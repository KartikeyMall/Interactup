import React from 'react';
import { Users, Mic, Heart } from 'lucide-react';

export const PillarsSection: React.FC = () => {
  return (
    <section id="pillars-section" className="ambient-section ambient-section--blue w-full bg-[#070a12] py-12 lg:py-14 border-b border-slate-800/80">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider">
            <span className="text-sky-400">Ways to grow</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="text-slate-400">Choose your next step</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-white mt-0.5">
            PRACTICE, CONNECT, BUILD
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

      </div>
    </section>
  );
};
