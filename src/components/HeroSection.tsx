import React, { useState } from 'react';
import {
  Compass,
  MessageSquare,
  Mic,
  Square,
  Zap,
  ArrowRight,
  RotateCw,
  Orbit,
} from 'lucide-react';
import { SpeechDiagnosticState } from '../types/interactup';
import { WHATSAPP_OFFICIAL_URL } from '../data/initialData';
import { SpeechDiagnostic3D } from './SpeechDiagnostic3D';
import { soundFX } from '../utils/soundEffects';

interface HeroSectionProps {
  diagnostic: SpeechDiagnosticState;
  onScrollTo: (sectionId: string) => void;
  onStartBooth: () => void;
  onFinishBoothEarly: () => void;
  onCycleTopic: () => void;
}

type StageViewMode = 'stage' | 'gyro' | 'wave';

export const HeroSection: React.FC<HeroSectionProps> = ({
  diagnostic,
  onScrollTo,
  onStartBooth,
  onFinishBoothEarly,
  onCycleTopic,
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
      className="relative w-full overflow-hidden bg-[#090d16] border-b border-slate-800/80 py-14 lg:py-20"
    >
      {/* Subtle atmospheric depth */}
      <div className="pointer-events-none absolute -top-40 -left-20 h-96 w-96 rounded-full bg-sky-950/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -right-32 h-[480px] w-[480px] rounded-full bg-slate-900/40 blur-3xl" />

      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col gap-4">
            <div className="text-xs font-semibold tracking-wider text-sky-400">
              14+ Active Initiatives · Student Tech &amp; Leadership Ecosystem
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.14] [text-wrap:balance]">
              YOU DON&apos;T HAVE TO BE GREAT TO START, BUT YOU HAVE TO START TO BE GREAT.
            </h1>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl">
              InteractUp is a structured, professional ecosystem designed for ambitious minds. Conquer stage fear, master public speaking, join wellness support circles, and build lifelong friendships in a 100% free and supportive community.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onScrollTo('wizard-section')}
                className="group interactive-btn inline-flex items-center justify-center gap-2 rounded-md bg-sky-500 hover:bg-sky-400 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <Compass className="w-4 h-4 transition-transform duration-200 group-hover:rotate-45" aria-hidden="true" />
                <span>Find Your Circle</span>
                <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
              </button>

              <a
                href={WHATSAPP_OFFICIAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group interactive-btn inline-flex items-center justify-center gap-2 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                <span>Join Official WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5 arrow-glide text-slate-400 group-hover:text-white" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onScrollTo('booth-section')}
                className="group interactive-btn inline-flex items-center justify-center gap-2 rounded-md bg-transparent hover:bg-slate-800/60 border border-slate-800 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-300 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Mic className="w-4 h-4 text-sky-400 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                <span>Try 30s Speech Booth</span>
                <ArrowRight className="w-3.5 h-3.5 arrow-glide text-slate-500 group-hover:text-sky-400" aria-hidden="true" />
              </button>
            </div>

            {/* Social Proof */}
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-lg bg-slate-900/60 border border-slate-800/80 px-4 py-3 text-xs sm:text-sm text-slate-400">
              <span className="font-semibold text-slate-200 tabular-nums">5,000+ Members Active Online</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="font-medium text-slate-300">Active Competitions</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Connect with genuine, supportive student builders.</span>
            </div>
          </div>

          {/* Right Column: 3D Acoustic Stage + Gyroscopic Telemetry Deck */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col [perspective:1200px]">
            <div
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{
                transform: `rotateX(${deckTilt.rx}deg) rotateY(${deckTilt.ry}deg)`,
                transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative rounded-xl bg-slate-900/95 border border-slate-800 p-4 sm:p-5 shadow-2xl shadow-sky-950/30"
            >
              {/* Top Header & Camera Presets */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
                <div className="flex items-center gap-2">
                  <Orbit className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-wide text-slate-100">
                    3D Acoustic Diagnostic Stage
                  </span>
                </div>

                <div className="flex items-center gap-1 rounded-md bg-slate-950/90 border border-slate-800 p-0.5">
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
              <div className="mt-3 rounded-lg bg-slate-950/85 border border-slate-800/80 px-3 py-2 flex items-center justify-between gap-2">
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
              <div className="relative my-3 h-[250px] sm:h-[280px] w-full overflow-hidden rounded-lg border border-slate-800/90 bg-[#060911]">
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
                <div className="rounded-lg bg-slate-950/90 border border-slate-800/80 px-3 py-2 flex flex-col justify-between">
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

                <div className="rounded-lg bg-slate-950/90 border border-slate-800/80 px-3 py-2 flex flex-col justify-between">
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

                <div className="rounded-lg bg-slate-950/90 border border-slate-800/80 px-3 py-2 flex flex-col justify-between">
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
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800/80">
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
