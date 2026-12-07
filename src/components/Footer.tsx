import React from 'react';
import { Phone, MessageSquare, ArrowRight } from 'lucide-react';
import { GovernanceTabId } from '../types/interactup';
import { WHATSAPP_OFFICIAL_URL } from '../data/initialData';

interface FooterProps {
  onNavigateSection: (sectionId: string, govTab?: GovernanceTabId) => void;
  onOpenImmersion: () => void;
  onOpenPolicy: (policy: 'conduct' | 'privacy') => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateSection,
  onOpenImmersion,
  onOpenPolicy,
}) => {
  return (
    <footer className="ambient-section ambient-section--teal w-full bg-[#070a12] border-t border-slate-800/80 mt-auto">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
          <div className="lg:col-span-2 flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-slate-800 border border-slate-700 flex items-center justify-center text-sky-400">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="3" />
                  <circle cx="19" cy="5" r="2" />
                  <circle cx="5" cy="19" r="2" />
                  <path d="M14.2 9.8 17.5 6.5M9.8 14.2 6.5 17.5" />
                </svg>
              </div>
              <span className="font-display text-sm font-bold tracking-wider text-white">INTERACTUP</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Focused ecosystem engineered for student creators, engineers, and digital innovators across global campuses.
            </p>
            <div className="flex items-center gap-2 mt-1">
              <Phone className="w-4 h-4 text-slate-400" aria-hidden="true" />
              <span className="text-xs text-slate-400">Official Hotline:</span>
              <a
                href="tel:+918383848516"
                className="text-xs text-slate-300 hover:text-white transition-colors font-mono-tabular"
              >
                +91 83838 48516
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[11px] uppercase tracking-wider text-slate-300 font-semibold mb-1">
              Initiatives
            </span>
            <button
              type="button"
              onClick={() => onNavigateSection('booth-section')}
              className="group text-left text-xs text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>30s Speaker Booth</span>
              <ArrowRight className="w-3 h-3 arrow-glide opacity-0 group-hover:opacity-100 text-sky-400 transition-opacity" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('streak-section')}
              className="group text-left text-xs text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>Streak Arena</span>
              <ArrowRight className="w-3 h-3 arrow-glide opacity-0 group-hover:opacity-100 text-sky-400 transition-opacity" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenImmersion}
              className="group text-left text-xs text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>University Immersion</span>
              <ArrowRight className="w-3 h-3 arrow-glide opacity-0 group-hover:opacity-100 text-sky-400 transition-opacity" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('launchpad-section')}
              className="group text-left text-xs text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>Startup Launchpad</span>
              <ArrowRight className="w-3 h-3 arrow-glide opacity-0 group-hover:opacity-100 text-sky-400 transition-opacity" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[11px] uppercase tracking-wider text-slate-300 font-semibold mb-1">
              Governance
            </span>
            <button
              type="button"
              onClick={() => onNavigateSection('governance-section', 'demerit')}
              className="group text-left text-xs text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>Demerit Policy &amp; Matrix</span>
              <ArrowRight className="w-3 h-3 arrow-glide opacity-0 group-hover:opacity-100 text-sky-400 transition-opacity" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('governance-section', 'leaderboard')}
              className="group text-left text-xs text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>Team Leaderboard</span>
              <ArrowRight className="w-3 h-3 arrow-glide opacity-0 group-hover:opacity-100 text-sky-400 transition-opacity" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('committee-section')}
              className="group text-left text-xs text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>Career Vault</span>
              <ArrowRight className="w-3 h-3 arrow-glide opacity-0 group-hover:opacity-100 text-sky-400 transition-opacity" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('governance-section', 'admin')}
              className="group text-left text-xs text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>Admin Console</span>
              <ArrowRight className="w-3 h-3 arrow-glide opacity-0 group-hover:opacity-100 text-sky-400 transition-opacity" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[11px] uppercase tracking-wider text-slate-300 font-semibold mb-1">
              Connect
            </span>
            <a
              href={WHATSAPP_OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group text-xs text-sky-400 hover:text-sky-300 transition-colors flex items-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp Circle</span>
              <ArrowRight className="w-3 h-3 arrow-glide" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onNavigateSection('gallery-section')}
              className="group text-left text-xs text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>Past community sessions</span>
              <ArrowRight className="w-3 h-3 arrow-glide opacity-0 group-hover:opacity-100 text-sky-400 transition-opacity" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('conduct')}
              className="group text-left text-xs text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>Student Code of Conduct</span>
              <ArrowRight className="w-3 h-3 arrow-glide opacity-0 group-hover:opacity-100 text-sky-400 transition-opacity" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="group text-left text-xs text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>Privacy &amp; Policy</span>
              <ArrowRight className="w-3 h-3 arrow-glide opacity-0 group-hover:opacity-100 text-sky-400 transition-opacity" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800/60 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 text-center md:text-left">
            © 2026 InteractUp Community. All rights reserved. Created for students and builders.
          </p>
          <p className="text-xs text-slate-500">
            100% Free Student Leadership &amp; Public Speaking Ecosystem
          </p>
        </div>
      </div>
    </footer>
  );
};
