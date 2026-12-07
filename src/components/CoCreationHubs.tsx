import React, { useState } from 'react';
import { Lightbulb, ArrowRight, ChevronDown, Rocket } from 'lucide-react';
import { MIND_NUTRIENTS_FORM_URL, PITCH_DECK_FORM_URL } from '../data/initialData';
import { soundFX } from '../utils/soundEffects';

export const CoCreationHubs: React.FC = () => {
  const [showLaunchpadDetails, setShowLaunchpadDetails] = useState(false);
  const [showNutrientsDetails, setShowNutrientsDetails] = useState(false);

  return (
    <section className="ambient-section ambient-section--teal w-full bg-[#090d16] py-12 lg:py-14 border-b border-slate-800/80">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Builders Launchpad */}
        <div
          id="launchpad-section"
          className="interactive-card flex flex-col justify-between rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 p-6"
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold">
                Builders Launchpad
              </span>
              <Rocket className="w-4 h-4 text-sky-400" aria-hidden="true" />
            </div>
            <h2 className="font-display text-xl font-bold uppercase tracking-tight text-white">
              STARTUP LAUNCHPAD
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              Co-create early-stage MVPs, match with CA/MBA/tech co-founders, and pitch in live weekend showcases.
            </p>

            {/* Compact 3 Highlight Chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="rounded-md bg-slate-950/80 border border-slate-800 px-2.5 py-1 text-[11px] text-slate-300">
                MVP Feedback
              </span>
              <span className="rounded-md bg-slate-950/80 border border-slate-800 px-2.5 py-1 text-[11px] text-slate-300">
                Co-Founder Matching
              </span>
              <span className="rounded-md bg-slate-950/80 border border-slate-800 px-2.5 py-1 text-[11px] text-slate-300">
                Weekend Pitches
              </span>
            </div>

            {showLaunchpadDetails && (
              <ul className="rounded-lg bg-slate-950/70 border border-slate-800 p-3.5 flex flex-col gap-1.5 text-xs text-slate-400">
                <li>
                  <strong className="text-slate-200">MVP Testing:</strong> Share functional mockups for rapid peer critiques.
                </li>
                <li>
                  <strong className="text-slate-200">Co-Founder Pairing:</strong> Connect with builders across finance, ops, and engineering.
                </li>
                <li>
                  <strong className="text-slate-200">Venture Pitching:</strong> Defend unit economics inside zero-ego cohort showcases.
                </li>
              </ul>
            )}
          </div>

          <div className="mt-5 pt-4 border-t border-slate-800/70 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setShowLaunchpadDetails((v) => !v);
                soundFX.playClick();
              }}
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 transition-colors"
            >
              <span>{showLaunchpadDetails ? 'Hide Guidelines' : 'View Guidelines'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  showLaunchpadDetails ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <a
              href={PITCH_DECK_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group interactive-btn inline-flex items-center gap-1.5 rounded-md bg-sky-500 hover:bg-sky-400 px-3.5 py-2 text-xs font-semibold text-slate-950 shrink-0 whitespace-nowrap"
            >
              <span>Submit Pitch Deck</span>
              <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Peer Intellectual Hub: Mind Nutrients */}
        <div
          id="mind-nutrients-section"
          className="interactive-card flex flex-col justify-between rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 p-6"
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] uppercase tracking-wider text-amber-400 font-semibold">
                Peer Intellectual Hub
              </span>
              <Lightbulb className="w-4 h-4 text-amber-400" aria-hidden="true" />
            </div>
            <h2 className="font-display text-xl font-bold uppercase tracking-tight text-white">
              MIND NUTRIENTS
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              Invite-only 6–7 member study batches teaching corporate casing, startup models, and valuation in 10-minute sprints.
            </p>

            {/* Compact 3 Highlight Chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="rounded-md bg-slate-950/80 border border-slate-800 px-2.5 py-1 text-[11px] text-slate-300">
                10-Min Micro-Teaching
              </span>
              <span className="rounded-md bg-slate-950/80 border border-slate-800 px-2.5 py-1 text-[11px] text-slate-300">
                Consulting &amp; Valuation
              </span>
              <span className="rounded-md bg-slate-950/80 border border-slate-800 px-2.5 py-1 text-[11px] text-slate-300">
                Invite-Only Batches
              </span>
            </div>

            {showNutrientsDetails && (
              <ul className="rounded-lg bg-slate-950/70 border border-slate-800 p-3.5 flex flex-col gap-1.5 text-xs text-slate-400">
                <li>
                  <strong className="text-slate-200">Rapid Structuring:</strong> Synthesize complex casing frameworks under strict timers.
                </li>
                <li>
                  <strong className="text-slate-200">Learn by Teaching:</strong> Research a topic independently and brief peers concisely.
                </li>
                <li>
                  <strong className="text-slate-200">Zero-Jealousy Circles:</strong> High-trust study cohorts with active peer review.
                </li>
              </ul>
            )}
          </div>

          <div className="mt-5 pt-4 border-t border-slate-800/70 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setShowNutrientsDetails((v) => !v);
                soundFX.playClick();
              }}
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 transition-colors"
            >
              <span>{showNutrientsDetails ? 'Hide Format' : 'View Format'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  showNutrientsDetails ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <a
              href={MIND_NUTRIENTS_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group interactive-btn inline-flex items-center gap-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:text-white shrink-0 whitespace-nowrap"
            >
              <span>Apply for Invite</span>
              <ArrowRight className="w-3.5 h-3.5 arrow-glide text-sky-400" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
