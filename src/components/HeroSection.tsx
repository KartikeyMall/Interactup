import React, { useState } from 'react';
import {
  Compass,
  Mic,
  Square,
  Zap,
  ArrowRight,
  RotateCw,
  Orbit,
  Users,
  Building2,
  Rocket,
} from 'lucide-react';
import { SpeechDiagnosticState } from '../types/interactup';
import { SpeechDiagnostic3D } from './SpeechDiagnostic3D';
import { soundFX } from '../utils/soundEffects';
import { WHATSAPP_OFFICIAL_URL } from '../data/initialData';

interface HeroSectionProps {
  diagnostic: SpeechDiagnosticState;
  onScrollTo: (sectionId: string) => void;
  onStartBooth: () => void;
  onFinishBoothEarly: () => void;
  onCycleTopic: () => void;
  onOpenImmersion: () => void;
}

type StageViewMode = 'stage' | 'gyro' | 'wave';

export const HeroSection: React.FC<HeroSectionProps> = ({
  diagnostic,
  onScrollTo,
  onStartBooth,
  onFinishBoothEarly,
  onCycleTopic,
  onOpenImmersion,
}) => {
  const [viewMode, setViewMode] = useState<StageViewMode>('stage');
  const [deckTilt, setDeckTilt] = useState({ rx: 0, ry: 0 });

  const displayTime =
    diagnostic.isRecording || diagnostic.hasCompleted ? `${diagnostic.timeLeft}s` : '22s';
  const displayPace =
    diagnostic.hasCompleted || diagnostic.isRecording ? diagnostic.paceWpm : 138;
  const displayFluency =
    diagnostic.hasCompleted || diagnostic.isRecording ? diagnostic.fluencyScore : 94;
  const displayFiller =
    diagnostic.hasCompleted || diagnostic.isRecording ? diagnostic.fillerCount : 0;

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setDeckTilt({
      rx: Number((-ny * 2.2).toFixed(2)),
      ry: Number((nx * 2.6).toFixed(2)),
    });
  };

  const handleCardMouseLeave = () => {
    setDeckTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="hero-section"
      className="hero-atmosphere relative w-full overflow-hidden border-b border-slate-800/80 py-14 lg:py-20"
    >
      <div className="relative z-10 mx-auto w-full min-w-0 max-w-screen px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Copy & Actions */}
          <div className="hero-copy lg:col-span-6 xl:col-span-6 flex min-w-0 flex-col gap-4">
            <div className="text-xs font-semibold tracking-wider text-sky-400">
              <span className="block max-w-full break-words">
                A free community for speaking, wellness &amp; building together
              </span>
            </div>

            <h1 className="w-full max-w-full break-words font-display text-3xl sm:text-4xl lg:text-[46px] font-bold text-white tracking-tight leading-[1.1] [text-wrap:balance]">
              Find your voice.<br className="sm:hidden" /> Find your people.
            </h1>

            <p className="w-full max-w-full text-slate-400 text-sm sm:text-base leading-relaxed">
              Practice speaking, find supportive peers, and build ideas together in a welcoming student community.
            </p>

            {/* Keep the existing circle-match action primary and surface community joining alongside it. */}
            <div className="flex flex-col flex-wrap items-start gap-2 pt-2 sm:flex-row sm:items-center sm:gap-3">
              <button
                type="button"
                onClick={() => onScrollTo('wizard-section')}
                className="group interactive-btn inline-flex items-center justify-center gap-2 rounded-md bg-sky-500 hover:bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <Compass className="w-4 h-4 transition-transform duration-200 group-hover:rotate-45" aria-hidden="true" />
                <span>Find your circle</span>
                <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
              </button>

              <a
                href={WHATSAPP_OFFICIAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group interactive-btn inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md px-3 py-2.5 text-xs sm:text-sm font-medium text-slate-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Users className="w-4 h-4 text-sky-400 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                <span>Join community</span>
                <ArrowRight className="w-3.5 h-3.5 arrow-glide text-slate-500 group-hover:text-sky-400" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onScrollTo('booth-section')}
                className="group interactive-btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md px-3 py-2.5 text-xs sm:text-sm font-medium text-slate-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Mic className="w-4 h-4 text-sky-400 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                <span>Try the 30-second booth</span>
                <ArrowRight className="w-3.5 h-3.5 arrow-glide text-slate-500 group-hover:text-sky-400" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Choose a path" className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => onScrollTo('wizard-section')}
                className="group rounded-lg border border-slate-700/70 bg-slate-950/35 p-3 text-left transition-colors hover:border-sky-500/50 hover:bg-slate-900/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span className="flex items-center gap-2 text-xs font-semibold text-slate-100">
                  <Users className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  Students
                </span>
                <span className="mt-1 block text-[11px] leading-relaxed text-slate-400">Find a peer circle or practice speaking.</span>
              </button>
              <button
                type="button"
                onClick={onOpenImmersion}
                className="group rounded-lg border border-slate-700/70 bg-slate-950/35 p-3 text-left transition-colors hover:border-teal-500/50 hover:bg-slate-900/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span className="flex items-center gap-2 text-xs font-semibold text-slate-100">
                  <Building2 className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
                  Campus &amp; partners
                </span>
                <span className="mt-1 block text-[11px] leading-relaxed text-slate-400">Explore the University Immersion Program.</span>
              </button>
              <button
                type="button"
                onClick={() => onScrollTo('launchpad-section')}
                className="group rounded-lg border border-slate-700/70 bg-slate-950/35 p-3 text-left transition-colors hover:border-violet-500/50 hover:bg-slate-900/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span className="flex items-center gap-2 text-xs font-semibold text-slate-100">
                  <Rocket className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                  Builders
                </span>
                <span className="mt-1 block text-[11px] leading-relaxed text-slate-400">Explore Startup Launchpad and pitch submissions.</span>
              </button>
            </nav>

          </div>

          {/* Right Column: 3D Acoustic Stage + Gyroscopic Telemetry Deck */}
          <div className="hero-stage w-full min-w-0 max-w-full lg:col-span-6 xl:col-span-6 flex flex-col [perspective:1200px]">
            <div
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{
                transform: `rotateX(${deckTilt.rx}deg) rotateY(${deckTilt.ry}deg)`,
                transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative z-10 w-full min-w-0 max-w-full p-1 sm:p-2"
            >
              {/* Top Header & Camera Presets */}
              <div className="flex flex-col items-start gap-2 pb-3 border-b border-slate-700/40 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-2">
                  <Orbit className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-wide text-slate-100">
                    3D Acoustic Diagnostic Stage
                  </span>
                </div>

                <div className="flex max-w-full items-center gap-1 self-end rounded-md bg-slate-950/90 border border-slate-800 p-0.5 sm:self-auto">
                  {(['stage', 'gyro', 'wave'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setViewMode(mode);
                        soundFX.playClick();
                      }}
                      className={`px-2 py-1 rounded text-[11px] font-medium capitalize transition-colors ${
                        viewMode === mode
                          ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                          : 'text-slate-400 hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              {/* Impromptu Topic Console */}
              <div className="mt-3 rounded-lg bg-slate-950/35 px-3 py-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Zap className="w-3.5 h-3.5 text-sky-400 shrink-0" aria-hidden="true" />
                  <span className="text-xs text-slate-300 truncate">
                    Topic:{' '}
                    <strong className="text-slate-100 font-medium">
                      {diagnostic.topic === 'Click "Start 30s Challenge" to generate challenge topic...'
                        ? 'Why failure in college is the highest ROI asset'
                        : diagnostic.topic}
                    </strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onCycleTopic}
                  title="Shuffle impromptu prompt"
                  className="group shrink-0 inline-flex items-center gap-1 rounded border border-slate-800 bg-slate-900 hover:border-sky-500/50 hover:text-sky-300 px-2 py-1 text-[11px] text-slate-400 transition-colors"
                >
                  <RotateCw className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180" aria-hidden="true" />
                  <span className="hidden sm:inline">Shuffle</span>
                </button>
              </div>

              {/* Central Unobstructed 3D WebGL Acoustic Instrument Viewport */}
              <div className="stage-viewport relative my-3 h-[250px] sm:h-[280px] w-full overflow-hidden rounded-lg">
                <SpeechDiagnostic3D diagnostic={diagnostic} viewMode={viewMode} />

                {/* Corner telemetry labels (opaque rgba surfaces, no backdrop-blur over WebGL) */}
                <div className="pointer-events-none absolute top-2.5 left-2.5 rounded-md border border-slate-800/90 bg-[#070a12]/90 px-2.5 py-1 flex items-center gap-2">
                  <span className="text-[11px] font-medium text-sky-400">
                    {diagnostic.isRecording ? 'Live Vocal Resonance' : 'Drag Stage to Orbit'}
                  </span>
                </div>

                <div className="pointer-events-none absolute top-2.5 right-2.5 rounded-md border border-slate-800/90 bg-[#070a12]/90 px-2.5 py-1 text-right">
                  <span className="text-sm font-semibold text-slate-100 font-mono-tabular">
                    {displayTime}
                  </span>
                  <span className="ml-1.5 text-[10px] uppercase tracking-wider text-slate-400">
                    Left
                  </span>
                </div>
              </div>

              {/* Semantic HUD Telemetry Deck */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-lg bg-slate-950/40 border border-slate-800/50 px-3 py-2 flex flex-col justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">
                    Pace
                  </span>
                  <div className="mt-0.5 flex items-baseline gap-1">
                    <span className="text-lg font-semibold text-slate-100 font-mono-tabular">
                      {displayPace}
                    </span>
                    <span className="text-[10px] text-slate-400">WPM</span>
                  </div>
                </div>

                <div className="rounded-lg bg-slate-950/40 border border-slate-800/50 px-3 py-2 flex flex-col justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">
                    Fluency
                  </span>
                  <div className="mt-0.5 flex items-baseline gap-1">
                    <span className="text-lg font-semibold text-emerald-400 font-mono-tabular">
                      {displayFluency}%
                    </span>
                    <span className="text-[10px] text-slate-400">Score</span>
                  </div>
                </div>

                <div className="rounded-lg bg-slate-950/40 border border-slate-800/50 px-3 py-2 flex flex-col justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">
                    Filler
                  </span>
                  <div className="mt-0.5 flex items-baseline gap-1">
                    <span className="text-lg font-semibold text-slate-200 font-mono-tabular">
                      {displayFiller}
                    </span>
                    <span className="text-[10px] text-slate-400">Words</span>
                  </div>
                </div>
              </div>

              {/* Interactive Footer Bar */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-700/40">
                {diagnostic.isRecording ? (
                  <button
                    type="button"
                    onClick={onFinishBoothEarly}
                    className="group interactive-btn inline-flex items-center gap-1.5 rounded-md bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 px-3 py-1.5 text-xs font-medium text-rose-300"
                  >
                    <Square className="w-3 h-3 fill-current" aria-hidden="true" />
                    <span>Finish &amp; Score Now</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onStartBooth}
                    className="group interactive-btn inline-flex items-center gap-1.5 rounded-md bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 px-3 py-1.5 text-xs font-semibold text-sky-300"
                  >
                    <Mic className="w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                    <span>{diagnostic.hasCompleted ? 'Run Another 30s Drill' : 'Start Live 30s Drill'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onScrollTo('booth-section')}
                  className="group text-xs text-sky-400 font-medium hover:text-sky-300 inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded px-1.5 py-1 transition-colors"
                >
                  <span>Open Full Booth</span>
                  <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
