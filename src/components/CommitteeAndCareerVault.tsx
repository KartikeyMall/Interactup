import React, { useState } from 'react';
import {
  FileText,
  GraduationCap,
  PenTool,
  Globe,
  Briefcase,
  Sparkles,
  Handshake,
  Lock,
  Unlock,
  ArrowRight,
  X,
} from 'lucide-react';
import { soundFX } from '../utils/soundEffects';

interface CommitteeAndCareerVaultProps {
  onOpenOfferModal: () => void;
  onOpenVolunteerModal: () => void;
}

interface PrivilegeHonor {
  id: string;
  tag: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  statusLabel: string;
  unlocked: boolean;
  icon: React.ReactNode;
}

const COMMITTEE_HONORS: PrivilegeHonor[] = [
  {
    id: 'offer',
    tag: 'Onboarding',
    title: 'Official Executive Offer Letter',
    shortDesc: 'Formal appointment letter on InteractUp stationery.',
    fullDesc:
      'Authenticated appointment letter on formal InteractUp corporate stationery certifying your tenure, executive role, and community credentials.',
    statusLabel: 'Available',
    unlocked: true,
    icon: <FileText className="w-4 h-4 text-sky-400" aria-hidden="true" />,
  },
  {
    id: 'tenure',
    tag: 'End of Tenure',
    title: 'Certificate of Tenure Completion',
    shortDesc: 'Verified institutional accreditation code.',
    fullDesc:
      'Formal institutional accreditation awarded upon successful conclusion of your official executive tenure with a verifiable verification code.',
    statusLabel: 'Tenure',
    unlocked: false,
    icon: <GraduationCap className="w-4 h-4 text-slate-300" aria-hidden="true" />,
  },
  {
    id: 'lor',
    tag: "Founder's Office",
    title: 'Letter of Recommendation (LOR)',
    shortDesc: 'Board-signed reference for admissions & grants.',
    fullDesc:
      'Bespoke executive reference letter signed by Founders & Board of Directors for university admissions, venture grants, and leadership roles based on performance.',
    statusLabel: 'Merit',
    unlocked: false,
    icon: <PenTool className="w-4 h-4 text-slate-300" aria-hidden="true" />,
  },
  {
    id: 'guild',
    tag: 'Lifetime Access',
    title: 'Executive Alum Guild',
    shortDesc: 'Private alumni directory, mentors & mixers.',
    fullDesc:
      'Lifetime VIP access to our closed executive alumni directory, senior corporate mentors, venture capital syndicates, and private alumni mixers worldwide.',
    statusLabel: 'Post-Tenure',
    unlocked: false,
    icon: <Globe className="w-4 h-4 text-slate-300" aria-hidden="true" />,
  },
  {
    id: 'endowment',
    tag: 'Board Fund',
    title: '20-Year Profit Endowment',
    shortDesc: 'Annual distributions based on tenure standing.',
    fullDesc:
      'Receive annual financial distributions for 20 years post-tenure from the Sovereign Board Fund, calculated on net appreciation points and zero-infraction standing.',
    statusLabel: 'Board Fund',
    unlocked: false,
    icon: <Briefcase className="w-4 h-4 text-slate-300" aria-hidden="true" />,
  },
  {
    id: 'sovereign',
    tag: 'Milestones',
    title: 'Sovereign Privileges',
    shortDesc: 'Founder grants, fellowships & roundtables.',
    fullDesc:
      'Classified institutional benefits, founder grants, speaker fellowships, and private global roundtables unsealed as impact milestones are conquered.',
    statusLabel: 'Classified',
    unlocked: false,
    icon: <Sparkles className="w-4 h-4 text-slate-300" aria-hidden="true" />,
  },
];

export const CommitteeAndCareerVault: React.FC<CommitteeAndCareerVaultProps> = ({
  onOpenOfferModal,
  onOpenVolunteerModal,
}) => {
  const [selectedHonor, setSelectedHonor] = useState<PrivilegeHonor | null>(null);

  return (
    <section
      id="committee-section"
      className="ambient-section ambient-section--violet w-full bg-[#070a12] py-12 lg:py-14 border-b border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            <span className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold">
              Career Vault &amp; Privilege Charter
            </span>
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-white">
              NATIONAL CORE COMMITTEE
            </h2>
          </div>
          <span className="text-xs text-slate-400">
            Click any honor tile to inspect charter details
          </span>
        </div>

        {/* 6 Sleek Micro-Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {COMMITTEE_HONORS.map((honor) => (
            <div
              key={honor.id}
              className="group interactive-card rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 p-4 flex flex-col justify-between gap-3"
            >
              <button
                type="button"
                onClick={() => {
                  setSelectedHonor(honor);
                  soundFX.playClick();
                }}
                className="text-left flex flex-col gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {honor.icon}
                    <span className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider">
                      {honor.tag}
                    </span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                      honor.unlocked ? 'text-emerald-400' : 'text-slate-400'
                    }`}
                  >
                    {honor.unlocked ? (
                      <Unlock className="w-3 h-3" aria-hidden="true" />
                    ) : (
                      <Lock className="w-3 h-3" aria-hidden="true" />
                    )}
                    <span>{honor.statusLabel}</span>
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-slate-100 group-hover:text-white">
                  {honor.title}
                </h3>
                <p className="text-xs text-slate-400">{honor.shortDesc}</p>
              </button>

              {honor.id === 'offer' && (
                <div className="pt-2 border-t border-slate-800/60 flex justify-end">
                  <button
                    type="button"
                    onClick={onOpenOfferModal}
                    className="group interactive-btn inline-flex items-center gap-1 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 text-xs font-medium text-sky-400 hover:text-sky-300"
                  >
                    <span>Request Letter</span>
                    <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Volunteer Callout Card */}
        <div className="interactive-card rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Handshake className="w-5 h-5 text-sky-400 shrink-0" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-medium text-slate-100">
              Want to volunteer for NGO &amp; join the Core Committee?
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenVolunteerModal}
            className="group interactive-btn inline-flex items-center gap-1.5 rounded-md bg-slate-100 hover:bg-white px-4 py-2 text-xs font-semibold text-slate-900 whitespace-nowrap shrink-0"
          >
            <span>WhatsApp Inquiry (+91 83838 48516)</span>
            <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Honor Charter Detail Modal */}
      {selectedHonor && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedHonor(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-xl bg-slate-900 border border-slate-800 p-6 shadow-2xl flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                {selectedHonor.icon}
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-sky-400 font-semibold block">
                    {selectedHonor.tag} · {selectedHonor.statusLabel}
                  </span>
                  <h3 className="text-base font-semibold text-slate-100">
                    {selectedHonor.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedHonor(null)}
                aria-label="Close modal"
                className="text-slate-400 hover:text-white p-1 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {selectedHonor.fullDesc}
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              {selectedHonor.id === 'offer' && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedHonor(null);
                    onOpenOfferModal();
                  }}
                  className="group interactive-btn inline-flex items-center gap-1 rounded-md bg-sky-500 hover:bg-sky-400 px-3.5 py-2 text-xs font-semibold text-slate-950"
                >
                  <span>Request Offer Letter</span>
                  <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedHonor(null)}
                className="rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3.5 py-2 text-xs text-slate-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
