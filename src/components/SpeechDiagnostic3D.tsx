import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { SpeechDiagnosticState } from '../types/interactup';
import { soundFX } from '../utils/soundEffects';

interface SpeechDiagnostic3DProps {
  diagnostic: SpeechDiagnosticState;
  viewMode?: 'stage' | 'gyro' | 'wave';
}

function probeSoftwareWebGL(): { supported: boolean; isSoftwareGl: boolean } {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { supported: false, isSoftwareGl: false };
  }
  try {
    const probeCanvas = document.createElement('canvas');
    const gl2 = probeCanvas.getContext('webgl2');
    const gl = gl2 || probeCanvas.getContext('webgl');
    if (!gl) {
      return { supported: false, isSoftwareGl: false };
    }
    const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = debugExt ? gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL) : '';
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(String(renderer));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: false };
  }
}

function createStageGridTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    ctx.clearRect(0, 0, size, size);

    // Radial contact shadow & stage glow
    const grad = ctx.createRadialGradient(cx, cy, 24, cx, cy, size * 0.48);
    grad.addColorStop(0, 'rgba(56, 189, 248, 0.24)');
    grad.addColorStop(0.42, 'rgba(14, 165, 233, 0.10)');
    grad.addColorStop(0.76, 'rgba(15, 23, 42, 0.35)');
    grad.addColorStop(1, 'rgba(6, 9, 17, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Concentric acoustic calibration rings
    const radii = [70, 120, 170, 218];
    radii.forEach((r, idx) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = idx % 2 === 0 ? 'rgba(56, 189, 248, 0.32)' : 'rgba(52, 211, 153, 0.2)';
      ctx.lineWidth = idx === 3 ? 2 : 1.25;
      if (idx === 1) {
        ctx.setLineDash([6, 8]);
      } else {
        ctx.setLineDash([]);
      }
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // Radial degree ticks
    for (let i = 0; i < 36; i++) {
      const angle = (i / 36) * Math.PI * 2;
      const inner = i % 3 === 0 ? 196 : 206;
      const outer = 218;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
      ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(125, 211, 252, 0.48)' : 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = i % 3 === 0 ? 2 : 1;
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export const SpeechDiagnostic3D: React.FC<SpeechDiagnostic3DProps> = ({
  diagnostic,
  viewMode = 'stage',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const diagnosticRef = useRef(diagnostic);
  const viewModeRef = useRef(viewMode);
  const [webglFallback, setWebglFallback] = useState(false);

  diagnosticRef.current = diagnostic;
  viewModeRef.current = viewMode;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const { supported, isSoftwareGl } = probeSoftwareWebGL();
    if (!supported || prefersReducedMotion) {
      setWebglFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: isSoftwareGl ? 'low-power' : 'high-performance',
      });
    } catch {
      setWebglFallback(true);
      return;
    }

    const dpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060911);
    scene.fog = new THREE.FogExp2(0x060911, 0.068);

    const initialW = Math.max(container.clientWidth, 320);
    const initialH = Math.max(container.clientHeight, 240);
    const camera = new THREE.PerspectiveCamera(38, initialW / initialH, 0.1, 60);
    camera.position.set(0, 2.35, 5.15);
    camera.lookAt(0, 0.2, 0);
    renderer.setSize(initialW, initialH, false);

    // Environment Map (Studio metallic & glass reflections)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3-Point + Atmospheric Lighting
    const hemiLight = new THREE.HemisphereLight(0x7dd3fc, 0x090d16, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 2.2);
    keyLight.position.set(3.8, 5.6, 4.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(512, 512);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimSkyLight = new THREE.PointLight(0x38bdf8, 3.6, 12, 1.4);
    rimSkyLight.position.set(-3.2, 2.2, -2.6);
    scene.add(rimSkyLight);

    const bounceEmeraldLight = new THREE.PointLight(0x34d399, 2.4, 10, 1.5);
    bounceEmeraldLight.position.set(2.8, -0.4, 2.2);
    scene.add(bounceEmeraldLight);

    // Disposable resource tracking
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // Root interactive stage group
    const rootStage = new THREE.Group();
    rootStage.position.y = -0.18;
    scene.add(rootStage);

    // 1) Grounded Isometric Soundstage Pedestal
    const stageGroup = new THREE.Group();
    rootStage.add(stageGroup);

    const gridTexture = createStageGridTexture();
    gridTexture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    textures.push(gridTexture);

    const floorDiskGeo = trackGeo(new THREE.CircleGeometry(2.75, 64));
    const floorDiskMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: gridTexture,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
      })
    );
    const floorDisk = new THREE.Mesh(floorDiskGeo, floorDiskMat);
    floorDisk.rotation.x = -Math.PI / 2;
    floorDisk.position.y = -0.68;
    stageGroup.add(floorDisk);

    const baseCylinderGeo = trackGeo(new THREE.CylinderGeometry(1.96, 2.18, 0.14, 48));
    const baseMetalMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        metalness: 0.84,
        roughness: 0.28,
      })
    );
    const baseCylinder = new THREE.Mesh(baseCylinderGeo, baseMetalMat);
    baseCylinder.position.y = -0.61;
    baseCylinder.receiveShadow = true;
    stageGroup.add(baseCylinder);

    const bevelRingGeo = trackGeo(new THREE.TorusGeometry(1.96, 0.028, 14, 72));
    const chromeTrimMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0369a1,
        emissiveIntensity: 0.45,
        metalness: 0.92,
        roughness: 0.16,
      })
    );
    const bevelRing = new THREE.Mesh(bevelRingGeo, chromeTrimMat);
    bevelRing.rotation.x = Math.PI / 2;
    bevelRing.position.y = -0.54;
    stageGroup.add(bevelRing);

    const innerDishGeo = trackGeo(new THREE.CylinderGeometry(1.22, 1.36, 0.06, 48));
    const innerDishMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x111827,
        metalness: 0.72,
        roughness: 0.24,
      })
    );
    const innerDish = new THREE.Mesh(innerDishGeo, innerDishMat);
    innerDish.position.y = -0.52;
    stageGroup.add(innerDish);

    // 4 Perimeter Acoustic Calibration Pillars
    const strutGeo = trackGeo(new THREE.CylinderGeometry(0.022, 0.03, 0.34, 12));
    const capGeo = trackGeo(new THREE.OctahedronGeometry(0.05, 0));
    const capMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x34d399,
        emissive: 0x10b981,
        emissiveIntensity: 0.7,
        metalness: 0.5,
        roughness: 0.2,
      })
    );
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const r = 1.88;
      const strut = new THREE.Mesh(strutGeo, baseMetalMat);
      strut.position.set(Math.cos(angle) * r, -0.37, Math.sin(angle) * r);
      stageGroup.add(strut);

      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.set(Math.cos(angle) * r, -0.18, Math.sin(angle) * r);
      stageGroup.add(cap);
    }

    // 2) Audio-Reactive Acoustic Core Orb + Faceted Halo Cage + Transducer Caps
    const orbGroup = new THREE.Group();
    orbGroup.position.y = 0.42;
    rootStage.add(orbGroup);

    const orbGeo = trackGeo(new THREE.IcosahedronGeometry(0.64, isSoftwareGl ? 3 : 4));
    const posAttr = orbGeo.attributes.position as THREE.BufferAttribute;
    const baseOrbPositions = new Float32Array(posAttr.array.length);
    baseOrbPositions.set(posAttr.array as Float32Array);

    const orbMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0ea5e9,
        emissive: 0x082f49,
        emissiveIntensity: 0.75,
        metalness: 0.38,
        roughness: 0.16,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
      })
    );
    const orbMesh = new THREE.Mesh(orbGeo, orbMat);
    orbMesh.castShadow = !isSoftwareGl;
    orbGroup.add(orbMesh);

    const cageGeo = trackGeo(new THREE.IcosahedronGeometry(0.83, 1));
    const cageMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x7dd3fc,
        emissive: 0x0284c7,
        emissiveIntensity: 0.45,
        wireframe: true,
        transparent: true,
        opacity: 0.42,
      })
    );
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    orbGroup.add(cageMesh);

    // Precision Studio Condenser Poles (top/bottom collar accents)
    const poleCollarGeo = trackGeo(new THREE.TorusGeometry(0.24, 0.022, 12, 32));
    const poleCollarTop = new THREE.Mesh(poleCollarGeo, chromeTrimMat);
    poleCollarTop.rotation.x = Math.PI / 2;
    poleCollarTop.position.y = 0.86;
    orbGroup.add(poleCollarTop);

    const poleCollarBottom = new THREE.Mesh(poleCollarGeo, chromeTrimMat);
    poleCollarBottom.rotation.x = Math.PI / 2;
    poleCollarBottom.position.y = -0.86;
    orbGroup.add(poleCollarBottom);

    // 3) 36-Bar Radial Harmonic EQ (InstancedMesh)
    const EQ_COUNT = 36;
    const eqBarGeo = trackGeo(new THREE.BoxGeometry(0.058, 1, 0.085));
    const eqBarMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.35,
        metalness: 0.6,
        roughness: 0.25,
      })
    );
    const eqMesh = new THREE.InstancedMesh(eqBarGeo, eqBarMat, EQ_COUNT);
    eqMesh.frustumCulled = false;
    rootStage.add(eqMesh);

    const eqSmoothed = new Float32Array(EQ_COUNT).fill(0.24);

    // 4) Dual Tilted Gyroscopic Rings + 30-Segment 3D Countdown Timer Arc
    const gyroGroup = new THREE.Group();
    gyroGroup.position.y = 0.42;
    rootStage.add(gyroGroup);

    const gyroOuterGeo = trackGeo(new THREE.TorusGeometry(1.12, 0.022, 14, 80));
    const gyroOuterMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        metalness: 0.9,
        roughness: 0.18,
      })
    );
    const gyroOuter = new THREE.Mesh(gyroOuterGeo, gyroOuterMat);
    gyroOuter.rotation.set(Math.PI * 0.34, 0.2, 0);
    gyroGroup.add(gyroOuter);

    const gyroInnerGeo = trackGeo(new THREE.TorusGeometry(0.98, 0.018, 14, 72));
    const gyroInnerMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x34d399,
        emissive: 0x059669,
        emissiveIntensity: 0.45,
        metalness: 0.85,
        roughness: 0.2,
      })
    );
    const gyroInner = new THREE.Mesh(gyroInnerGeo, gyroInnerMat);
    gyroInner.rotation.set(-Math.PI * 0.28, 0.4, Math.PI * 0.18);
    gyroGroup.add(gyroInner);

    // 30-Segment 3D Timer Ring orbiting cleanly around equatorial plane
    const TIMER_SEGMENTS = 30;
    const timerSegGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.032, 0.045));
    const timerSegMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.42,
        metalness: 0.55,
        roughness: 0.22,
      })
    );
    const timerRingMesh = new THREE.InstancedMesh(timerSegGeo, timerSegMat, TIMER_SEGMENTS);
    timerRingMesh.frustumCulled = false;
    timerRingMesh.position.y = 0.42;
    timerRingMesh.rotation.x = 0.22;
    rootStage.add(timerRingMesh);

    // 5) Undulating 3D Particle Wave Field (Points)
    const WAVE_COLS = 34;
    const WAVE_ROWS = 14;
    const PARTICLE_COUNT = WAVE_COLS * WAVE_ROWS;
    const wavePositions = new Float32Array(PARTICLE_COUNT * 3);
    const waveColors = new Float32Array(PARTICLE_COUNT * 3);
    const waveBaseXZ = new Float32Array(PARTICLE_COUNT * 2);

    let pIdx = 0;
    for (let r = 0; r < WAVE_ROWS; r++) {
      for (let c = 0; c < WAVE_COLS; c++) {
        const u = (c / (WAVE_COLS - 1)) * 2 - 1; // -1..1
        const v = (r / (WAVE_ROWS - 1)) * 2 - 1; // -1..1
        const wx = u * 3.8;
        const wz = v * 1.9 - 1.15;
        waveBaseXZ[pIdx * 2] = wx;
        waveBaseXZ[pIdx * 2 + 1] = wz;
        wavePositions[pIdx * 3] = wx;
        wavePositions[pIdx * 3 + 1] = -0.35;
        wavePositions[pIdx * 3 + 2] = wz;

        const mix = (u + 1) * 0.5;
        waveColors[pIdx * 3] = THREE.MathUtils.lerp(0.22, 0.2, mix);
        waveColors[pIdx * 3 + 1] = THREE.MathUtils.lerp(0.74, 0.83, mix);
        waveColors[pIdx * 3 + 2] = THREE.MathUtils.lerp(0.97, 0.6, mix);
        pIdx++;
      }
    }

    const waveGeo = trackGeo(new THREE.BufferGeometry());
    waveGeo.setAttribute('position', new THREE.BufferAttribute(wavePositions, 3));
    waveGeo.setAttribute('color', new THREE.BufferAttribute(waveColors, 3));
    const waveMat = trackMat(
      new THREE.PointsMaterial({
        size: isSoftwareGl ? 0.055 : 0.045,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      })
    );
    const wavePoints = new THREE.Points(waveGeo, waveMat);
    rootStage.add(wavePoints);

    // Pre-allocated animation helpers (ZERO allocations per frame)
    const _vec3 = new THREE.Vector3();
    const _scale = new THREE.Vector3();
    const _quat = new THREE.Quaternion();
    const _mat4 = new THREE.Matrix4();
    const _color = new THREE.Color();
    const _skyColor = new THREE.Color(0x38bdf8);
    const _emeraldColor = new THREE.Color(0x34d399);
    const _mutedColor = new THREE.Color(0x1e293b);
    const _emissiveSky = new THREE.Color(0x0c4a6e);
    const _emissiveEmerald = new THREE.Color(0x065f46);

    // Initialize static 30-segment timer positions once, then update colors smoothly
    const timerRadius = 1.62;
    for (let i = 0; i < TIMER_SEGMENTS; i++) {
      const angle = (i / TIMER_SEGMENTS) * Math.PI * 2 - Math.PI / 2;
      _vec3.set(Math.cos(angle) * timerRadius, 0, Math.sin(angle) * timerRadius);
      _quat.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -angle + Math.PI / 2);
      _scale.set(1, 1, 1);
      _mat4.compose(_vec3, _quat, _scale);
      timerRingMesh.setMatrixAt(i, _mat4);
      timerRingMesh.setColorAt(i, _skyColor);
    }
    timerRingMesh.instanceMatrix.needsUpdate = true;
    if (timerRingMesh.instanceColor) timerRingMesh.instanceColor.needsUpdate = true;

    // Interactive Pointer Parallax & Drag Orbit
    let targetPointerX = 0;
    let targetPointerY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let targetDragYaw = 0.25;
    let targetDragPitch = 0;
    let dragYaw = 0.25;
    let dragPitch = 0;

    const handlePointerEnter = () => {
      soundFX.playArrowHover();
    };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      renderer.domElement.setPointerCapture?.(e.pointerId);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        targetPointerX = THREE.MathUtils.clamp(nx, -1, 1);
        targetPointerY = THREE.MathUtils.clamp(ny, -1, 1);
      }
      if (isDragging) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        targetDragYaw += dx * 0.0085;
        targetDragPitch = THREE.MathUtils.clamp(targetDragPitch + dy * 0.005, -0.35, 0.42);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      isDragging = false;
      renderer.domElement.releasePointerCapture?.(e.pointerId);
    };

    const handlePointerLeave = () => {
      targetPointerX = 0;
      targetPointerY = 0;
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerenter', handlePointerEnter);
    domEl.addEventListener('pointerdown', handlePointerDown);
    domEl.addEventListener('pointermove', handlePointerMove);
    domEl.addEventListener('pointerup', handlePointerUp);
    domEl.addEventListener('pointerleave', handlePointerLeave);

    // ResizeObserver for crisp responsive viewport
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(200, Math.floor(entry.contentRect.width));
        const h = Math.max(180, Math.floor(entry.contentRect.height));
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      }
    });
    resizeObserver.observe(container);

    // Context Loss Handling
    let contextLost = false;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const handleContextRestored = () => {
      contextLost = false;
    };
    domEl.addEventListener('webglcontextlost', handleContextLost);
    domEl.addEventListener('webglcontextrestored', handleContextRestored);

    // Software-WebGL-safe frame pacing helper
    const gl2Ctx = renderer.getContext() as WebGL2RenderingContext;
    const hasSync =
      typeof WebGL2RenderingContext !== 'undefined' && gl2Ctx instanceof WebGL2RenderingContext;

    const afterDraw = (onReady: () => void) => {
      if (isSoftwareGl && hasSync && typeof gl2Ctx.fenceSync === 'function') {
        const sync = gl2Ctx.fenceSync(gl2Ctx.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (sync) {
          gl2Ctx.flush();
          const check = () => {
            if (disposed) {
              gl2Ctx.deleteSync(sync);
              return;
            }
            const status = gl2Ctx.clientWaitSync(sync, 0, 0);
            if (status === gl2Ctx.ALREADY_SIGNALED || status === gl2Ctx.CONDITION_SATISFIED) {
              gl2Ctx.deleteSync(sync);
              timeoutId = window.setTimeout(onReady, 80);
            } else {
              rafId = requestAnimationFrame(check);
            }
          };
          rafId = requestAnimationFrame(check);
          return;
        }
      }
      rafId = requestAnimationFrame(onReady);
    };

    const clock = new THREE.Clock();
    const yAxis = new THREE.Vector3(0, 1, 0);
    let rafId = 0;
    let timeoutId = 0;
    let disposed = false;
    let smoothedEnergy = 0.25;
    let smoothedFluencyRatio = 0.94;
    let lastProgressFilled = -1;

    const tick = () => {
      if (disposed) return;
      if (contextLost) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const diag = diagnosticRef.current;
      const mode = viewModeRef.current;

      // Aggregate vocal energy from diagnostic waveform
      const wf = diag.waveform;
      let wfSum = 0;
      for (let i = 0; i < wf.length; i++) {
        wfSum += wf[i];
      }
      const rawEnergy = wf.length > 0 ? wfSum / (wf.length * 100) : 0.45;
      const activeBoost = diag.isRecording ? 1.0 : 0.42;
      const targetEnergy = THREE.MathUtils.clamp(rawEnergy * activeBoost, 0.16, 1.0);
      smoothedEnergy = THREE.MathUtils.damp(smoothedEnergy, targetEnergy, 6.5, delta);

      const fluencyRatio = THREE.MathUtils.clamp(
        (diag.hasCompleted || diag.isRecording ? diag.fluencyScore : 94) / 100,
        0.5,
        1
      );
      smoothedFluencyRatio = THREE.MathUtils.damp(smoothedFluencyRatio, fluencyRatio, 4, delta);

      // Smooth pointer parallax & drag damping
      pointerX = THREE.MathUtils.damp(pointerX, targetPointerX, 6, delta);
      pointerY = THREE.MathUtils.damp(pointerY, targetPointerY, 6, delta);
      if (!isDragging) {
        targetDragYaw += delta * (diag.isRecording ? 0.34 : 0.14);
      }
      dragYaw = THREE.MathUtils.damp(dragYaw, targetDragYaw, 7, delta);
      dragPitch = THREE.MathUtils.damp(dragPitch, targetDragPitch, 7, delta);

      // View mode camera framing
      const camTargetY = mode === 'gyro' ? 1.55 : mode === 'wave' ? 2.65 : 2.28;
      const camTargetZ = mode === 'gyro' ? 4.45 : mode === 'wave' ? 5.65 : 5.05;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerX * 0.48, 4.5, delta);
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        camTargetY - pointerY * 0.32 + dragPitch * 1.1,
        4.5,
        delta
      );
      camera.position.z = THREE.MathUtils.damp(camera.position.z, camTargetZ, 4.5, delta);
      camera.lookAt(0, 0.24, 0);

      rootStage.rotation.y = dragYaw * 0.4 + pointerX * 0.16;
      rootStage.rotation.x = pointerY * 0.06 + dragPitch * 0.35;

      // 1) Displace acoustic core orb vertices smoothly
      const orbPos = orbGeo.attributes.position as THREE.BufferAttribute;
      const orbArr = orbPos.array as Float32Array;
      const amp = 0.032 + smoothedEnergy * (diag.isRecording ? 0.145 : 0.068);
      const freqMult = diag.isRecording ? 4.2 : 2.3;
      for (let i = 0; i < orbArr.length; i += 3) {
        const bx = baseOrbPositions[i];
        const by = baseOrbPositions[i + 1];
        const bz = baseOrbPositions[i + 2];
        const wave1 = Math.sin(bx * 4.5 + elapsed * freqMult) * Math.cos(by * 4.2 - elapsed * 2.1);
        const wave2 = Math.sin(bz * 5.1 + elapsed * 3.1);
        const displacement = 1 + (wave1 * 0.65 + wave2 * 0.35) * amp;
        orbArr[i] = bx * displacement;
        orbArr[i + 1] = by * displacement;
        orbArr[i + 2] = bz * displacement;
      }
      orbPos.needsUpdate = true;
      orbGeo.computeVertexNormals();

      orbMesh.rotation.y = elapsed * (0.28 + smoothedEnergy * 0.35);
      cageMesh.rotation.y = -elapsed * 0.22;
      cageMesh.rotation.z = Math.sin(elapsed * 0.5) * 0.15;
      const cageScale = 1 + smoothedEnergy * 0.11;
      cageMesh.scale.setScalar(cageScale);

      // Tint core orb & accent light smoothly by fluency + speech energy
      const emeraldBlend = THREE.MathUtils.clamp((smoothedFluencyRatio - 0.78) / 0.22, 0, 1);
      orbMat.color.lerpColors(_skyColor, _emeraldColor, emeraldBlend * 0.55);
      orbMat.emissive.lerpColors(_emissiveSky, _emissiveEmerald, emeraldBlend * 0.6);
      orbMat.emissiveIntensity = 0.55 + smoothedEnergy * 0.75;
      bounceEmeraldLight.intensity = 1.6 + emeraldBlend * 1.8 + smoothedEnergy * 1.2;
      rimSkyLight.intensity = 2.8 + smoothedEnergy * 1.6;

      // 2) Update 36 Radial EQ Bars (InstancedMesh)
      const eqRadius = 1.38;
      for (let i = 0; i < EQ_COUNT; i++) {
        const wfIdx = i % wf.length;
        const binNorm = wf[wfIdx] / 100;
        const harmonicRipple =
          0.18 + 0.14 * Math.sin(elapsed * (diag.isRecording ? 6.4 : 2.6) + i * 0.45);
        const targetH = THREE.MathUtils.clamp(
          (diag.isRecording ? binNorm * 0.92 : binNorm * 0.48) + harmonicRipple,
          0.12,
          1.15
        );
        eqSmoothed[i] = THREE.MathUtils.damp(eqSmoothed[i], targetH, 10, delta);

        const barH = eqSmoothed[i];
        const angle = (i / EQ_COUNT) * Math.PI * 2;
        _vec3.set(
          Math.cos(angle) * eqRadius,
          -0.46 + barH * 0.5,
          Math.sin(angle) * eqRadius
        );
        _quat.setFromAxisAngle(yAxis, -angle);
        _scale.set(1, barH, 1);
        _mat4.compose(_vec3, _quat, _scale);
        eqMesh.setMatrixAt(i, _mat4);

        const colorRatio = THREE.MathUtils.clamp((barH - 0.15) / 0.85, 0, 1);
        _color.lerpColors(_skyColor, _emeraldColor, colorRatio * 0.85);
        eqMesh.setColorAt(i, _color);
      }
      eqMesh.instanceMatrix.needsUpdate = true;
      if (eqMesh.instanceColor) eqMesh.instanceColor.needsUpdate = true;

      // 3) Spin Dual Gyroscopic Rings & Update 3D Timer Segments
      const gyroSpeed = diag.isRecording ? 1.35 : 0.55;
      gyroOuter.rotation.z += delta * gyroSpeed * 0.75;
      gyroOuter.rotation.y += delta * gyroSpeed * 0.35;
      gyroInner.rotation.x -= delta * gyroSpeed * 0.85;
      gyroInner.rotation.z -= delta * gyroSpeed * 0.4;

      const effectiveSeconds =
        diag.isRecording || diag.hasCompleted ? diag.timeLeft : 22;
      const filledSegments = Math.round(
        THREE.MathUtils.clamp(effectiveSeconds / 30, 0, 1) * TIMER_SEGMENTS
      );
      if (filledSegments !== lastProgressFilled) {
        lastProgressFilled = filledSegments;
        for (let i = 0; i < TIMER_SEGMENTS; i++) {
          if (i < filledSegments) {
            const t = i / TIMER_SEGMENTS;
            _color.lerpColors(_skyColor, _emeraldColor, t * 0.7);
            timerRingMesh.setColorAt(i, _color);
          } else {
            timerRingMesh.setColorAt(i, _mutedColor);
          }
        }
        if (timerRingMesh.instanceColor) timerRingMesh.instanceColor.needsUpdate = true;
      }
      timerRingMesh.rotation.z = Math.sin(elapsed * 0.6) * 0.08;

      // 4) Undulate 3D Particle Wave Field
      const wavePosAttr = waveGeo.attributes.position as THREE.BufferAttribute;
      const waveArr = wavePosAttr.array as Float32Array;
      const waveAmp = 0.12 + smoothedEnergy * 0.24;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const wx = waveBaseXZ[i * 2];
        const wz = waveBaseXZ[i * 2 + 1];
        const wy =
          -0.68 +
          Math.sin(wx * 1.15 + elapsed * 1.45) * waveAmp +
          Math.cos(wz * 1.65 - elapsed * 1.1) * (waveAmp * 0.65);
        waveArr[i * 3 + 1] = wy;
      }
      wavePosAttr.needsUpdate = true;

      renderer.render(scene, camera);
      afterDraw(tick);
    };

    afterDraw(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timeoutId);
      resizeObserver.disconnect();
      domEl.removeEventListener('pointerenter', handlePointerEnter);
      domEl.removeEventListener('pointerdown', handlePointerDown);
      domEl.removeEventListener('pointermove', handlePointerMove);
      domEl.removeEventListener('pointerup', handlePointerUp);
      domEl.removeEventListener('pointerleave', handlePointerLeave);
      domEl.removeEventListener('webglcontextlost', handleContextLost);
      domEl.removeEventListener('webglcontextrestored', handleContextRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglFallback) {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#060911] p-6">
        <div className="flex items-end gap-1.5 h-24">
          {diagnostic.waveform.map((val, idx) => (
            <span
              key={idx}
              style={{ height: `${Math.max(18, Math.min(100, val))}%` }}
              className={`w-2 rounded-full ${idx % 2 === 0 ? 'bg-sky-400' : 'bg-emerald-400'}`}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="relative h-full w-full cursor-grab active:cursor-grabbing select-none overflow-hidden bg-[#060911]"
      aria-label="Interactive 3D Acoustic Stage, Radial Harmonic EQ, and Particle Wave Field"
    />
  );
};
