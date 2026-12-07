import React, { useState } from 'react';
import {
  Mic,
  Square,
  RotateCcw,
  Share2,
  Award,
  Sparkles,
  Copy,
  Check,
  MessageSquare,
  ArrowRight,
  RefreshCw,
  Compass,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SpeechDiagnosticState, StreakMilestone, StudioTabId } from '../types/interactup';
import {
  ACCOMPLISHMENT_OPTIONS,
  ACTIVE_MATCH_PEERS,
  STREAK_MILESTONES,
  WHATSAPP_OFFICIAL_URL,
  WHATSAPP_SHARE_URL,
} from '../data/initialData';
import { soundFX } from '../utils/soundEffects';

interface UpskillToolsSectionProps {
  activeTab: StudioTabId;
  onTabChange: (tab: StudioTabId) => void;
  diagnostic: SpeechDiagnosticState;
  onStartBooth: () => void;
  onFinishBoothEarly: () => void;
  onResetBooth: () => void;
  onCycleTopic: () => void;
  onInspectCertificate: (milestone: StreakMilestone) => void;
}

const Q1_OPTIONS = [
  'College / University Student',
  'MBA Student, CA, or Finance Professional',
  'Early Stage Founder or Entrepreneur',
  'Corporate Working Professional',
  'Creative Writer, Actor, or Artist',
];

const Q2_OPTIONS = [
  { label: 'Impromptu Speaking & Fluency', value: 'Impromptu Speaking, Stage Fear & Fluency' },
  { label: 'Personal Brand & LinkedIn', value: 'Personal Branding & LinkedIn Networks' },
  { label: 'Wellness & True Friends', value: 'Mental Wellness, Support & True Friends' },
  { label: 'Corporate Casing & Models', value: 'Corporate Casing, Excel & Valuation Modelling' },
  { label: 'Pitching Startups & Capital', value: 'Pitching Startups & Raising Capital' },
];

const Q3_OPTIONS = [
  { label: 'Weekly meetings', value: 'Highly consistent' },
  { label: 'Bi-weekly workshops', value: 'Flexible' },
  { label: 'Weekend debates', value: 'Casual' },
];

const STUDIO_TABS: { id: StudioTabId; label: string; badge: string; icon: React.ReactNode }[] = [
  { id: 'booth', label: '30s Speaker Booth', badge: 'Mic', icon: <Mic className="w-3.5 h-3.5" /> },
  { id: 'streak', label: 'Streak Ladder', badge: 'Rewards', icon: <Award className="w-3.5 h-3.5" /> },
  { id: 'portfolio', label: 'LinkedIn Builder', badge: 'Post', icon: <Sparkles className="w-3.5 h-3.5" /> },
  { id: 'wizard', label: 'Circle Matchmaker', badge: 'Quiz', icon: <Compass className="w-3.5 h-3.5" /> },
];

export const UpskillToolsSection: React.FC<UpskillToolsSectionProps> = ({
  activeTab,
  onTabChange,
  diagnostic,
  onStartBooth,
  onFinishBoothEarly,
  onResetBooth,
  onCycleTopic,
  onInspectCertificate,
}) => {
  // Streak Simulator State
  const [streak, setStreak] = useState(0);
  const [streakStatus, setStreakStatus] = useState<'Active Journey' | 'Paused (Saved)'>('Active Journey');
  const [streakFeed, setStreakFeed] = useState(
    'Log wins or losses to test how Pauses-on-Loss preserves your rank.'
  );

  const handleWinMatch = () => {
    const next = streak + 1;
    setStreak(next);
    setStreakStatus('Active Journey');
    setStreakFeed(`Victory logged — streak climbs to ${next} wins.`);
    soundFX.playSuccess();
  };

  const handleLoseMatch = () => {
    setStreakStatus('Paused (Saved)');
    setStreakFeed(`Match paused — your ${streak}-win streak stays locked and safe.`);
    soundFX.playWarning();
  };

  const handleResetStreak = () => {
    setStreak(0);
    setStreakStatus('Active Journey');
    setStreakFeed('Streak reset to 0.');
    soundFX.playClick();
  };

  const getStreakSummary = () => {
    if (streak < 3) return { level: 'Newcomer', nextTarget: `${3 - streak} Wins Needed` };
    if (streak < 7) return { level: 'Novice (Bronze)', nextTarget: `${7 - streak} Wins to Silver` };
    if (streak < 12) return { level: 'Adept (Silver)', nextTarget: `${12 - streak} Wins to Gold` };
    if (streak < 20) return { level: 'Master (Gold)', nextTarget: `${20 - streak} Wins to Sovereign` };
    return { level: 'Sovereign Fellow', nextTarget: 'Max Level Verified!' };
  };

  const streakSummary = getStreakSummary();

  // LinkedIn Portfolio Builder State
  const [accomplishment, setAccomplishment] = useState(ACCOMPLISHMENT_OPTIONS[0]);
  const [winDesc, setWinDesc] = useState(
    'Conquered stage anxiety in my first 30s impromptu debate round.'
  );
  const [generatedPost, setGeneratedPost] = useState(
    'Click "Generate Post" to format your LinkedIn update...'
  );
  const [copiedPost, setCopiedPost] = useState(false);

  const handleGeneratePost = () => {
    const cleanWin =
      winDesc.trim() || 'Delivered a high-stakes 30s impromptu speech with steady pacing.';
    const hookByCategory: Record<string, string> = {
      'Completed weekly Fluency Debate Session':
        'Stage anxiety dissolves in live 30-second peer drills.',
      'Unlocked verified Streak Rewards Certificate':
        'Consistency compounds faster when progress pauses instead of resetting.',
      'Solved a corporate case study casing challenge':
        'Ten minutes of structured problem-solving sharpens every instinct.',
      'Shared a wellness milestone in Connect Circle':
        'Builders thrive inside zero-ego circles built on honest support.',
      'Pitched a co-created startup idea at Hub':
        'Defending an MVP live beats months of silent planning.',
    };

    const post = [
      'Growth is a measurable habit.',
      '',
      `This week at InteractUp: ${accomplishment}.`,
      `Milestone: ${cleanWin}`,
      '',
      hookByCategory[accomplishment] ||
        'Peer practice turns hesitation into clear executive communication.',
      '',
      '#InteractUp #PublicSpeaking #Leadership #StudentBuilders',
    ].join('\n');

    setGeneratedPost(post);
    setCopiedPost(false);
    soundFX.playSuccess();
  };

  const handleCopyPost = async () => {
    try {
      await navigator.clipboard.writeText(generatedPost);
    } catch {
      // Fallback handled visually
    }
    setCopiedPost(true);
    soundFX.playSuccess();
    setTimeout(() => setCopiedPost(false), 2400);
  };

  // Matchmaker Wizard State
  const [q1, setQ1] = useState(Q1_OPTIONS[0]);
  const [q2, setQ2] = useState(Q2_OPTIONS[0].value);
  const [q3, setQ3] = useState(Q3_OPTIONS[0].value);

  const handleRestartQuiz = () => {
    setQ1(Q1_OPTIONS[0]);
    setQ2(Q2_OPTIONS[0].value);
    setQ3(Q3_OPTIONS[0].value);
  };

  const getMatchRecommendation = () => {
    if (q2.includes('Impromptu')) {
      return {
        primaryTitle: 'Impromptu Fluency Arena',
        primaryDesc: `Weekly live debate rounds tailored for ${q1.toLowerCase()} (${q3.toLowerCase()}).`,
        secondaryTitle: 'Connect Circle & Wellness Chapter',
        secondaryDesc: 'Zero-ego space for check-ins, authentic friendships, and peer encouragement.',
      };
    }
    if (q2.includes('Branding')) {
      return {
        primaryTitle: 'LinkedIn Portfolio Lab',
        primaryDesc: `Turn casing solutions and debate wins into verified LinkedIn stories (${q3} cadence).`,
        secondaryTitle: '30-Second Speaker Booth Guild',
        secondaryDesc: 'Record crisp 30s vocal diagnostics alongside your public portfolio.',
      };
    }
    if (q2.includes('Wellness')) {
      return {
        primaryTitle: 'Connect Circle Sanctuaries',
        primaryDesc: 'Zero-ego support circles where peers connect authentically.',
        secondaryTitle: 'City Chapter Offline Mixers',
        secondaryDesc: 'Casual coffee check-ins across New Delhi and Bangalore.',
      };
    }
    if (q2.includes('Casing')) {
      return {
        primaryTitle: 'Mind Nutrients: Casing Cell',
        primaryDesc: '10-minute micro-teaching batches covering consulting and valuation.',
        secondaryTitle: 'Appreciation Leaderboard',
        secondaryDesc: 'Lead weekly outlines to earn verified points and LOR eligibility.',
      };
    }
    return {
      primaryTitle: 'Builders Startup Launchpad',
      primaryDesc: 'MVP testing and co-founder matchmaking for student founders.',
      secondaryTitle: 'Co-Founder Matching Portal',
      secondaryDesc: 'Pair with CA, MBA, and engineering builders to validate pitch decks.',
    };
  };

  const recommendation = getMatchRecommendation();

  return (
    <section
      id="upskill-studio"
      className="ambient-section ambient-section--teal w-full bg-[#090d16] py-12 lg:py-14 border-b border-slate-800/80"
    >
      {/* Hidden anchor targets so legacy section links still resolve cleanly */}
      <span id="booth-section" className="sr-only" />
      <span id="streak-section" className="sr-only" />
      <span id="portfolio-section" className="sr-only" />
      <span id="wizard-section" className="sr-only" />

      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 flex flex-col gap-6">
        {/* Studio Header + Tab Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold">
              Interactive Upskill Studio
            </span>
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-white">
              PRACTICE, TRACK &amp; MATCH
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-950/85 border border-slate-800 p-1.5"
            role="tablist"
            aria-label="Upskill interactive tools"
          >
            {STUDIO_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    onTabChange(tab.id);
                    soundFX.playClick();
                  }}
                  className={`interactive-btn inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-sky-500 text-slate-950 font-semibold shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tool Panel */}
        <AnimatePresence mode="wait">
          {activeTab === 'booth' && (
            <motion.div
              key="studio-booth"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl bg-slate-900/60 border border-slate-800 p-5 sm:p-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Active Booth Console */}
                <div className="lg:col-span-7 flex flex-col gap-3.5 rounded-xl bg-slate-950/75 border border-slate-800 p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-300">
                      {diagnostic.isRecording
                        ? diagnostic.usingMic
                          ? 'Microphone Live · Listening'
                          : 'Simulated Capture Active'
                        : diagnostic.hasCompleted
                          ? 'Diagnostic Complete'
                          : '30-Second Speaker Booth'}
                    </span>
                    <span className="text-base font-mono-tabular font-semibold text-sky-400">
                      {diagnostic.timeLeft}s
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 rounded-lg bg-slate-900/60 border border-slate-800/60 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-400 uppercase font-medium">
                        Impromptu Prompt
                      </span>
                      <button
                        type="button"
                        onClick={onCycleTopic}
                        disabled={diagnostic.isRecording}
                        className="inline-flex items-center gap-1 text-[11px] text-sky-400 hover:text-sky-300 disabled:opacity-40 transition-colors"
                      >
                        <RefreshCw className="w-3 h-3" aria-hidden="true" />
                        <span>Shuffle</span>
                      </button>
                    </div>
                    <p className="text-sm font-medium text-slate-100">{diagnostic.topic}</p>
                  </div>

                  {/* Live Frequency Bars */}
                  <div className="flex h-14 items-center justify-center gap-1.5 rounded-lg bg-slate-900/40 border border-slate-800/50 px-4">
                    {diagnostic.waveform.map((val, idx) => (
                      <div
                        key={idx}
                        style={{ height: `${Math.max(15, Math.min(95, val))}%` }}
                        className={`w-1.5 rounded-full transition-all duration-150 ${
                          diagnostic.isRecording
                            ? idx % 2 === 0
                              ? 'bg-sky-400'
                              : 'bg-emerald-400'
                            : idx % 3 === 0
                              ? 'bg-sky-500/70'
                              : 'bg-slate-600'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="rounded-lg bg-slate-900/60 border border-slate-800/60 p-3">
                    <span className="text-[10px] font-semibold text-slate-400 uppercase">
                      Live Transcript
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed mt-0.5 min-h-[2rem]">
                      {diagnostic.transcript}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {!diagnostic.isRecording ? (
                      <button
                        type="button"
                        onClick={onStartBooth}
                        className="group interactive-btn inline-flex items-center gap-1.5 rounded-md bg-sky-500 hover:bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 shadow-sm"
                      >
                        <Mic className="w-4 h-4 transition-transform group-hover:scale-110" aria-hidden="true" />
                        <span>Start 30s Challenge</span>
                        <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={onFinishBoothEarly}
                        className="group interactive-btn inline-flex items-center gap-1.5 rounded-md bg-rose-600 hover:bg-rose-500 px-4 py-2 text-xs font-semibold text-white shadow-sm"
                      >
                        <Square className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Finish &amp; Score Now</span>
                        <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={onResetBooth}
                      className="group interactive-btn inline-flex items-center gap-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white"
                    >
                      <RotateCcw className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-rotate-90" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>

                {/* Scorecard Output */}
                <div className="lg:col-span-5 flex flex-col gap-3.5 rounded-xl bg-slate-950/75 border border-slate-800 p-4 sm:p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-slate-100">Confidence Scorecard</h3>
                    <span className="text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">
                      {diagnostic.hasCompleted
                        ? 'Finalized'
                        : diagnostic.isRecording
                          ? 'Live'
                          : 'Baseline'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-lg bg-slate-900/60 border border-slate-800/60 p-3 flex flex-col">
                      <span className="text-base font-semibold text-slate-100 font-mono-tabular">
                        {diagnostic.fluencyScore}/100
                      </span>
                      <span className="text-xs text-slate-400">Fluency</span>
                    </div>
                    <div className="rounded-lg bg-slate-900/60 border border-slate-800/60 p-3 flex flex-col">
                      <span className="text-base font-semibold text-emerald-400">
                        {diagnostic.relevanceLabel}
                      </span>
                      <span className="text-xs text-slate-400">Relevance</span>
                    </div>
                    <div className="rounded-lg bg-slate-900/60 border border-slate-800/60 p-3 flex flex-col">
                      <span className="text-base font-semibold text-slate-100 font-mono-tabular">
                        {diagnostic.paceWpm} WPM
                      </span>
                      <span className="text-xs text-slate-400">Speaking Pace</span>
                    </div>
                    <div className="rounded-lg bg-slate-900/60 border border-slate-800/60 p-3 flex flex-col">
                      <span className="text-base font-semibold text-slate-200 font-mono-tabular">
                        {diagnostic.fillerCount}
                      </span>
                      <span className="text-xs text-slate-400">Filler Words</span>
                    </div>
                  </div>

                  <div className="rounded-lg bg-slate-900/60 border border-slate-800/60 p-3">
                    <p className="text-xs text-slate-300 leading-relaxed">{diagnostic.capturedSummary}</p>
                  </div>

                  <a
                    href={WHATSAPP_SHARE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group interactive-btn inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 py-2.5 text-xs font-medium text-slate-200 hover:text-white"
                  >
                    <Share2 className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                    <span>Share Scorecard on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5 arrow-glide text-slate-400 group-hover:text-white" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'streak' && (
            <motion.div
              key="studio-streak"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl bg-slate-900/60 border border-slate-800 p-5 sm:p-6 flex flex-col gap-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-slate-100">
                    Certificate Streak Simulator
                  </h3>
                  <p className="text-xs text-slate-400">
                    Pauses on loss — losing never resets your unlocked progress.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleWinMatch}
                    className="interactive-btn rounded-md bg-sky-500 hover:bg-sky-400 px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-sm"
                  >
                    Win Match
                  </button>
                  <button
                    type="button"
                    onClick={handleLoseMatch}
                    className="interactive-btn rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-200"
                  >
                    Lose Match
                  </button>
                  <button
                    type="button"
                    onClick={handleResetStreak}
                    className="interactive-btn rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-800 px-3 py-2 text-xs text-slate-400 hover:text-slate-200"
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                <div className="rounded-lg bg-slate-950/75 border border-slate-800 p-3">
                  <span className="text-[11px] text-slate-400 uppercase font-medium">Level</span>
                  <div className="text-sm font-semibold text-slate-100 mt-0.5">{streakSummary.level}</div>
                </div>
                <div className="rounded-lg bg-slate-950/75 border border-slate-800 p-3">
                  <span className="text-[11px] text-slate-400 uppercase font-medium">Win Streak</span>
                  <div className="text-sm font-semibold text-sky-400 font-mono-tabular mt-0.5">{streak}</div>
                </div>
                <div className="rounded-lg bg-slate-950/75 border border-slate-800 p-3">
                  <span className="text-[11px] text-slate-400 uppercase font-medium">Status</span>
                  <div
                    className={`text-sm font-semibold mt-0.5 ${
                      streakStatus === 'Active Journey' ? 'text-emerald-400' : 'text-amber-400'
                    }`}
                  >
                    {streakStatus}
                  </div>
                </div>
                <div className="rounded-lg bg-slate-950/75 border border-slate-800 p-3">
                  <span className="text-[11px] text-slate-400 uppercase font-medium">Next Unlock</span>
                  <div className="text-sm font-semibold text-slate-200 font-mono-tabular mt-0.5">
                    {streakSummary.nextTarget}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {STREAK_MILESTONES.map((milestone) => {
                  const unlocked = streak >= milestone.winsRequired;
                  return (
                    <button
                      key={milestone.id}
                      type="button"
                      onClick={() => unlocked && onInspectCertificate(milestone)}
                      disabled={!unlocked}
                      className={`group text-left rounded-lg border p-3 flex items-center justify-between gap-2 transition-all duration-200 ${
                        unlocked
                          ? 'interactive-card bg-slate-950/90 border-sky-500/40 hover:border-sky-400 cursor-pointer'
                          : 'bg-slate-950/40 border-slate-800/60 opacity-50 cursor-default'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Award
                          className={`w-4 h-4 shrink-0 ${
                            unlocked ? 'text-sky-400' : 'text-slate-500'
                          }`}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <span className="text-xs font-semibold block text-slate-200 truncate">
                            {milestone.title}
                          </span>
                          <span className="text-[11px] text-slate-400 block">
                            {unlocked ? 'View Certificate' : `${milestone.winsRequired} Wins`}
                          </span>
                        </div>
                      </div>
                      {unlocked && (
                        <ArrowRight className="w-3.5 h-3.5 text-sky-400 arrow-glide shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-lg bg-slate-950/70 border border-slate-800 px-3.5 py-2.5 text-xs text-slate-300">
                {streakFeed}
              </div>
            </motion.div>
          )}

          {activeTab === 'portfolio' && (
            <motion.div
              key="studio-portfolio"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl bg-slate-900/60 border border-slate-800 p-5 sm:p-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-6 flex flex-col gap-3.5 rounded-xl bg-slate-950/75 border border-slate-800 p-4 sm:p-5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#0A66C2] text-white font-bold text-[11px]">
                      in
                    </span>
                    <h3 className="text-sm font-semibold text-slate-100">
                      LinkedIn Portfolio Post Builder
                    </h3>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-300" htmlFor="select-accomplishment">
                      Accomplishment
                    </label>
                    <select
                      id="select-accomplishment"
                      value={accomplishment}
                      onChange={(e) => setAccomplishment(e.target.value)}
                      className="rounded-lg bg-slate-900 border border-slate-800 p-2.5 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                    >
                      {ACCOMPLISHMENT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-300" htmlFor="input-win-desc">
                      1-Sentence Win
                    </label>
                    <input
                      id="input-win-desc"
                      type="text"
                      value={winDesc}
                      onChange={(e) => setWinDesc(e.target.value)}
                      placeholder="Describe your speaking or casing win..."
                      className="rounded-lg bg-slate-900 border border-slate-800 p-2.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleGeneratePost}
                    className="interactive-btn inline-flex items-center justify-center gap-1.5 rounded-md bg-sky-500 hover:bg-sky-400 px-4 py-2.5 text-xs font-semibold text-slate-950 shadow-sm"
                  >
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    <span>Generate Post</span>
                  </button>
                </div>

                <div className="lg:col-span-6 flex flex-col gap-3.5 rounded-xl bg-slate-950/75 border border-slate-800 p-4 sm:p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs">
                        IB
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-200">
                          InteractUp Builder
                        </span>
                        <span className="text-[11px] text-slate-400">Preview</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyPost}
                      className="interactive-btn inline-flex items-center gap-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-white"
                    >
                      {copiedPost ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="rounded-lg bg-slate-900/60 border border-slate-800/60 p-3.5 min-h-[120px]">
                    <p className="text-xs text-slate-300 whitespace-pre-line leading-relaxed">
                      {generatedPost}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'wizard' && (
            <motion.div
              key="studio-wizard"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl bg-slate-900/60 border border-slate-800 p-5 sm:p-6 flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex flex-col gap-2 rounded-lg bg-slate-950/75 border border-slate-800 p-3.5">
                  <span className="text-xs font-semibold text-slate-200">1. Profile</span>
                  <div className="flex flex-col gap-1.5">
                    {Q1_OPTIONS.map((option) => (
                      <label
                        key={option}
                        className={`flex items-center gap-2 rounded-md border p-2 cursor-pointer transition-colors ${
                          q1 === option
                            ? 'bg-slate-800/80 border-sky-500/50'
                            : 'bg-slate-900/60 border-slate-800/60 hover:bg-slate-800/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="q1"
                          checked={q1 === option}
                          onChange={() => setQ1(option)}
                          className="accent-sky-500"
                        />
                        <span className="text-xs text-slate-300">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2 rounded-lg bg-slate-950/75 border border-slate-800 p-3.5">
                  <span className="text-xs font-semibold text-slate-200">2. Focus</span>
                  <div className="flex flex-col gap-1.5">
                    {Q2_OPTIONS.map((option) => (
                      <label
                        key={option.value}
                        className={`flex items-center gap-2 rounded-md border p-2 cursor-pointer transition-colors ${
                          q2 === option.value
                            ? 'bg-slate-800/80 border-sky-500/50'
                            : 'bg-slate-900/60 border-slate-800/60 hover:bg-slate-800/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="q2"
                          checked={q2 === option.value}
                          onChange={() => setQ2(option.value)}
                          className="accent-sky-500"
                        />
                        <span className="text-xs text-slate-300">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2 rounded-lg bg-slate-950/75 border border-slate-800 p-3.5">
                  <span className="text-xs font-semibold text-slate-200">3. Cadence</span>
                  <div className="flex flex-col gap-1.5">
                    {Q3_OPTIONS.map((option) => (
                      <label
                        key={option.value}
                        className={`flex items-center gap-2 rounded-md border p-2 cursor-pointer transition-colors ${
                          q3 === option.value
                            ? 'bg-slate-800/80 border-sky-500/50'
                            : 'bg-slate-900/60 border-slate-800/60 hover:bg-slate-800/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="q3"
                          checked={q3 === option.value}
                          onChange={() => setQ3(option.value)}
                          className="accent-sky-500"
                        />
                        <span className="text-xs text-slate-300">{option.label}</span>
                      </label>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleRestartQuiz}
                    className="mt-auto rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 text-xs text-slate-300 hover:text-white transition-colors"
                  >
                    Reset Choices
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div className="interactive-card rounded-lg bg-slate-950/75 border border-slate-800 p-4 flex flex-col justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-sky-400 font-semibold uppercase tracking-wider">
                      Primary Circle Match
                    </span>
                    <h4 className="text-sm font-semibold text-slate-100 mt-1">
                      {recommendation.primaryTitle}
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">{recommendation.primaryDesc}</p>
                  </div>
                  <a
                    href={WHATSAPP_OFFICIAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300"
                  >
                    <span>Join on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
                  </a>
                </div>

                <div className="interactive-card rounded-lg bg-slate-950/75 border border-slate-800 p-4 flex flex-col justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                      Matched Peers Online
                    </span>
                    <div className="grid grid-cols-3 gap-2 mt-2">
                      {ACTIVE_MATCH_PEERS.map((peer) => (
                        <a
                          key={peer.name}
                          href={WHATSAPP_OFFICIAL_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md bg-slate-900/80 border border-slate-800 hover:border-sky-500/40 p-2 flex items-center justify-between gap-1 transition-colors"
                        >
                          <div className="min-w-0">
                            <span className="text-[11px] font-medium text-slate-200 block truncate">
                              {peer.name}
                            </span>
                            <span className="text-[10px] text-slate-400 block truncate">
                              {peer.subtitle}
                            </span>
                          </div>
                          <MessageSquare className="w-3.5 h-3.5 text-sky-400 shrink-0" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
