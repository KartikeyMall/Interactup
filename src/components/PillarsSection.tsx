import React from 'react';
import { Users, Mic, Heart, ArrowUpRight, Landmark } from 'lucide-react';

interface PillarsSectionProps {
  onOpenImmersion: () => void;
}

export const PillarsSection: React.FC<PillarsSectionProps> = ({ onOpenImmersion }) => {
  return (
    <section id="pillars-section" className="w-full bg-[#070a12] py-12 lg:py-14 border-b border-slate-800/80">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider">
            <span className="text-sky-400">Our Growth Promise</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="text-slate-400">Three Core Pillars</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-white mt-0.5">
            DEVELOPMENT &amp; HAPPINESS
          </h2>
        </div>

        {/* 3 Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="group interactive-card flex flex-col justify-between rounded-xl bg-slate-900/60 border border-slate-800 p-5 hover:border-slate-700">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <div className="h-9 w-9 rounded-lg bg-slate-800 border border-slate-700/80 flex items-center justify-center text-sky-400 group-hover:scale-105 group-hover:border-sky-500/40 transition-all duration-200">
                  <Users className="w-4 h-4" aria-hidden="true" />
                </div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  Zero-Ego Guarantee
                </span>
              </div>
              <h3 className="text-base font-semibold text-slate-100">Supportive Peer Network</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Students, MBAs, CAs, and creatives connect as genuine peers with zero card-swapping ego.
              </p>
            </div>
          </div>

          <div className="group interactive-card flex flex-col justify-between rounded-xl bg-slate-900/60 border border-slate-800 p-5 hover:border-slate-700">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <div className="h-9 w-9 rounded-lg bg-slate-800 border border-slate-700/80 flex items-center justify-center text-sky-400 group-hover:scale-105 group-hover:border-sky-500/40 transition-all duration-200">
                  <Mic className="w-4 h-4" aria-hidden="true" />
                </div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  Certified Fluency
                </span>
              </div>
              <h3 className="text-base font-semibold text-slate-100">Fearless Impromptu Speaking</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Conquer stage fear in live 30-second drills and weekly certified speaking cohorts.
              </p>
            </div>
          </div>

          <div className="group interactive-card flex flex-col justify-between rounded-xl bg-slate-900/60 border border-slate-800 p-5 hover:border-slate-700">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <div className="h-9 w-9 rounded-lg bg-slate-800 border border-slate-700/80 flex items-center justify-center text-emerald-400 group-hover:scale-105 group-hover:border-emerald-500/40 transition-all duration-200">
                  <Heart className="w-4 h-4" aria-hidden="true" />
                </div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  Life Support Circles
                </span>
              </div>
              <h3 className="text-base font-semibold text-slate-100">Wellness &amp; Authentic Bonds</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Curated wellness circles built for honest check-ins, resilience, and lifelong friendships.
              </p>
            </div>
          </div>
        </div>

        {/* 4 Metric Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="interactive-card rounded-lg bg-slate-900/40 border border-slate-800/70 hover:border-slate-700 p-3.5 flex flex-col">
            <span className="text-lg font-bold text-white font-mono-tabular">14+</span>
            <span className="text-xs text-slate-400 mt-0.5">Active Initiatives</span>
          </div>
          <div className="interactive-card rounded-lg bg-slate-900/40 border border-slate-800/70 hover:border-slate-700 p-3.5 flex flex-col">
            <span className="text-lg font-bold text-white">Wellness</span>
            <span className="text-xs text-slate-400 mt-0.5">Peer Support Chapters</span>
          </div>
          <div className="interactive-card rounded-lg bg-slate-900/40 border border-slate-800/70 hover:border-slate-700 p-3.5 flex flex-col">
            <span className="text-lg font-bold text-white">Soft Skills</span>
            <span className="text-xs text-slate-400 mt-0.5">Fluency &amp; Debates</span>
          </div>
          <div className="interactive-card rounded-lg bg-slate-900/40 border border-slate-800/70 hover:border-slate-700 p-3.5 flex flex-col">
            <span className="text-lg font-bold text-white">100% Free</span>
            <span className="text-xs text-slate-400 mt-0.5">For All Student Builders</span>
          </div>
        </div>

        {/* Featured Banner: University Immersion */}
        <div className="relative overflow-hidden rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 px-5 py-4 shadow-sm interactive-card">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex flex-col gap-0.5 max-w-2xl">
              <span className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold">
                Featured Chapter
              </span>
              <h3 className="text-base font-semibold text-slate-100 flex items-center gap-2">
                <Landmark className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
                <span>University Immersion Program · New Delhi Edition</span>
              </h3>
            </div>
            <button
              type="button"
              onClick={onOpenImmersion}
              className="group interactive-btn inline-flex items-center gap-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200 hover:text-white shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <ArrowUpRight className="w-4 h-4 text-sky-400 arrow-glide-diag" aria-hidden="true" />
              <span>View Schedule</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
