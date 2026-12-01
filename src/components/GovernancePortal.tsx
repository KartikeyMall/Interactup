import React, { useEffect, useState } from 'react';
import {
  Scale,
  Trophy,
  Target,
  Shield,
  Lock,
  CheckCircle2,
  Star,
  UserPlus,
  Award,
  AlertTriangle,
  KeyRound,
  CloudUpload,
  Copy,
  Check,
  X,
  ArrowRight,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AppreciationTask,
  CitationLog,
  DemeritLog,
  GovernanceTabId,
  LeaderboardMember,
  OfferLetterRequest,
  PeerReview,
  WarningNotice,
} from '../types/interactup';
import { soundFX } from '../utils/soundEffects';

interface GovernancePortalProps {
  activeTab: GovernanceTabId;
  onTabChange: (tab: GovernanceTabId) => void;
  drawerOpen: boolean;
  onOpenDrawer: (tab?: GovernanceTabId) => void;
  onCloseDrawer: () => void;
  leaderboard: LeaderboardMember[];
  citations: CitationLog[];
  demeritLogs: DemeritLog[];
  warnings: WarningNotice[];
  tasks: AppreciationTask[];
  reviews: PeerReview[];
  offerRequests: OfferLetterRequest[];
  onClaimTask: (taskId: string) => void;
  onSubmitReview: (review: Omit<PeerReview, 'id' | 'submittedAt'>) => void;
  onAddMember: (name: string, initialPoints: number) => void;
  onAwardPoints: (memberName: string, points: number, reason: string) => void;
  onAssignDemerit: (memberName: string, points: number, reason: string) => void;
  onIssueWarning: (memberName: string, category: string, message: string) => void;
  onUpdatePasscodes: (teamPass: string, adminPass: string) => void;
  onSaveToStorage: () => void;
  onExportBackup: () => string;
}

const RATING_LABELS: Record<number, string> = {
  1: '1/5 - Needs Immediate Support',
  2: '2/5 - Developing Consistency',
  3: '3/5 - Solid Contribution',
  4: '4/5 - Strong Peer Ownership',
  5: '5/5 - Outstanding Leadership',
};

export const GovernancePortal: React.FC<GovernancePortalProps> = ({
  activeTab,
  onTabChange,
  drawerOpen,
  onOpenDrawer,
  onCloseDrawer,
  leaderboard,
  citations,
  demeritLogs,
  warnings,
  tasks,
  reviews,
  offerRequests,
  onClaimTask,
  onSubmitReview,
  onAddMember,
  onAwardPoints,
  onAssignDemerit,
  onIssueWarning,
  onUpdatePasscodes,
  onSaveToStorage,
  onExportBackup,
}) => {
  // Policy acknowledgement state
  const [policyAcknowledged, setPolicyAcknowledged] = useState(false);

  // Peer Review form state
  const [reviewMember, setReviewMember] = useState('');
  const [reviewProject, setReviewProject] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewFeedback, setReviewFeedback] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewError, setReviewError] = useState('');

  // Admin Console form state
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberPoints, setNewMemberPoints] = useState('');

  const [awardMember, setAwardMember] = useState('');
  const [awardPoints, setAwardPoints] = useState('');
  const [awardReason, setAwardReason] = useState('');

  const [demeritMember, setDemeritMember] = useState('');
  const [demeritPoints, setDemeritPoints] = useState('');
  const [demeritReason, setDemeritReason] = useState('');

  const [warningMember, setWarningMember] = useState('');
  const [warningCategory, setWarningCategory] = useState('Operational Advisory');
  const [warningMessage, setWarningMessage] = useState('');

  const [teamPasscode, setTeamPasscode] = useState('');
  const [adminPasscode, setAdminPasscode] = useState('');
  const [adminToast, setAdminToast] = useState<string | null>(null);
  const [copiedBackup, setCopiedBackup] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseDrawer();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, onCloseDrawer]);

  const showAdminToast = (msg: string) => {
    setAdminToast(msg);
    setTimeout(() => setAdminToast(null), 3200);
  };

  const sortedLeaderboard = [...leaderboard].sort((a, b) => b.points - a.points);
  const claimedTasks = tasks.filter((t) => t.claimed);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewMember || !reviewProject.trim() || !reviewFeedback.trim()) {
      setReviewError('Please select a member, enter the initiative name, and provide feedback.');
      return;
    }
    setReviewError('');
    onSubmitReview({
      memberName: reviewMember,
      project: reviewProject.trim(),
      rating: reviewRating,
      feedback: reviewFeedback.trim(),
    });
    setReviewMember('');
    setReviewProject('');
    setReviewFeedback('');
    setReviewRating(5);
    setReviewSuccess(true);
    soundFX.playSuccess();
    setTimeout(() => setReviewSuccess(false), 3200);
  };

  const handleAddMemberSubmit = () => {
    if (!newMemberName.trim()) {
      showAdminToast('Enter a member name before adding to the leaderboard.');
      soundFX.playWarning();
      return;
    }
    const pts = Number.isFinite(Number(newMemberPoints)) && newMemberPoints !== '' ? Number(newMemberPoints) : 0;
    onAddMember(newMemberName.trim(), Math.max(0, pts));
    setNewMemberName('');
    setNewMemberPoints('');
    soundFX.playSuccess();
    showAdminToast('Member added to Team Appreciation Leaderboard.');
  };

  const handleAwardSubmit = () => {
    if (!awardMember.trim() || !awardReason.trim()) {
      showAdminToast('Specify a candidate name and official citation reason.');
      soundFX.playWarning();
      return;
    }
    const pts = Math.max(1, Number(awardPoints) || 10);
    onAwardPoints(awardMember.trim(), pts, awardReason.trim());
    setAwardMember('');
    setAwardPoints('');
    setAwardReason('');
    soundFX.playSuccess();
    showAdminToast(`Credited +${pts} appreciation points and logged citation.`);
  };

  const handleDemeritSubmit = () => {
    if (!demeritMember.trim() || !demeritReason.trim()) {
      showAdminToast('Specify target member and infraction notice reason.');
      soundFX.playWarning();
      return;
    }
    const pts = Math.abs(Number(demeritPoints) || 1);
    onAssignDemerit(demeritMember.trim(), pts, demeritReason.trim());
    setDemeritMember('');
    setDemeritPoints('');
    setDemeritReason('');
    soundFX.playWarning();
    showAdminToast(`Recorded ${pts} confidential system demerit point(s).`);
  };

  const handleWarningSubmit = () => {
    if (!warningMember.trim() || !warningMessage.trim()) {
      showAdminToast('Specify target member and warning message.');
      soundFX.playWarning();
      return;
    }
    onIssueWarning(warningMember.trim(), warningCategory, warningMessage.trim());
    setWarningMember('');
    setWarningMessage('');
    soundFX.playWarning();
    showAdminToast('Official advisory warning dispatched.');
  };

  const handlePasscodeSubmit = () => {
    if (!teamPasscode.trim() && !adminPasscode.trim()) {
      showAdminToast('Enter at least one new passcode to update.');
      soundFX.playWarning();
      return;
    }
    onUpdatePasscodes(teamPasscode.trim(), adminPasscode.trim());
    setTeamPasscode('');
    setAdminPasscode('');
    soundFX.playSuccess();
    showAdminToast('System access passcodes updated.');
  };

  const handleCopyBackup = async () => {
    const payload = onExportBackup();
    try {
      await navigator.clipboard.writeText(payload);
    } catch {
      // Fallback handled visually
    }
    setCopiedBackup(true);
    soundFX.playSuccess();
    setTimeout(() => setCopiedBackup(false), 2600);
  };

  const tabs: { id: GovernanceTabId; label: string; icon: React.ReactNode }[] = [
    { id: 'demerit', label: 'Accountability & Demerit Policy', icon: <Scale className="w-3.5 h-3.5" /> },
    { id: 'leaderboard', label: 'Team Leaderboard & Citations', icon: <Trophy className="w-3.5 h-3.5" /> },
    { id: 'tasks', label: 'Tasks & Peer Reviews', icon: <Target className="w-3.5 h-3.5" /> },
    { id: 'admin', label: 'Master Admin Console Preview', icon: <Shield className="w-3.5 h-3.5" /> },
  ];

  const openTaskCount = tasks.filter((t) => !t.claimed).length;

  return (
    <>
      {/* Compact Landing Strip */}
      <section id="governance-section" className="w-full bg-[#090d16] py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <span className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold">
                Transparent Community Ledger
              </span>
              <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-white">
                GOVERNANCE &amp; LEADERBOARD
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenDrawer('demerit')}
              className="group interactive-btn inline-flex items-center gap-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200 hover:text-white self-start sm:self-auto"
            >
              <Shield className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
              <span>Open Governance Portal</span>
              <ArrowRight className="w-3.5 h-3.5 arrow-glide text-sky-400" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Snapshot Card 1: Top Leaderboard */}
            <div className="interactive-card rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Top Leaders</span>
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono-tabular">
                    {sortedLeaderboard.length} Members
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  {sortedLeaderboard.slice(0, 3).map((m, idx) => (
                    <div
                      key={m.id}
                      className="flex items-center justify-between rounded-md bg-slate-950/75 border border-slate-800/70 px-3 py-1.5 text-xs"
                    >
                      <span className="text-slate-200 truncate">
                        <span className="text-sky-400 font-mono-tabular mr-1.5">#{idx + 1}</span>
                        {m.name}
                      </span>
                      <span className="text-emerald-400 font-mono-tabular font-semibold shrink-0">
                        {m.points} pts
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenDrawer('leaderboard')}
                className="group inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300"
              >
                <span>View Full Leaderboard &amp; Citations</span>
                <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
              </button>
            </div>

            {/* Snapshot Card 2: Tasks & Reviews */}
            <div className="interactive-card rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-wider text-emerald-400 font-semibold flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Appreciation Tasks</span>
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono-tabular">
                    {openTaskCount} Open
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-slate-100">
                  Claim Tasks &amp; Rate Teammates
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Pick active community initiatives to earn appreciation points or submit confidential peer reviews.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenDrawer('tasks')}
                className="group inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300"
              >
                <span>Open Tasks &amp; Peer Reviews</span>
                <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
              </button>
            </div>

            {/* Snapshot Card 3: Accountability Code & Admin Console */}
            <div className="interactive-card rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-wider text-slate-300 font-semibold flex items-center gap-1.5">
                    <Scale className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
                    <span>Policy &amp; Admin</span>
                  </span>
                  <span className="text-[11px] text-slate-400">4-Tier Code</span>
                </div>
                <h3 className="text-sm font-semibold text-slate-100">
                  Demerit Matrix &amp; Admin Console
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Inspect non-linear accountability tiers, grievance appeal rights, and Master Admin controls.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenDrawer('demerit')}
                  className="group inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300"
                >
                  <span>Read Policy</span>
                  <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
                </button>
                <span className="text-slate-700" aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onOpenDrawer('admin')}
                  className="group inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white"
                >
                  <span>Admin Console</span>
                  <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Governance Drawer Modal */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            key="gov-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) onCloseDrawer();
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Governance, Matrix & Admin Console"
            className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 40, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full max-w-5xl overflow-y-auto bg-[#090d16] border-l border-slate-800 p-5 sm:p-8 flex flex-col gap-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold">
                    Operational Disclosure Portal
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white">
                    GOVERNANCE, MATRIX &amp; ADMIN CONSOLE
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onCloseDrawer}
                  aria-label="Close governance portal"
                  className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tab Buttons */}
              <div
                className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-950/80 border border-slate-800 p-1.5"
                role="tablist"
                aria-label="Governance portal tabs"
              >
                {tabs.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onTabChange(tab.id)}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-slate-800 text-slate-100 border border-slate-700'
                          : 'text-slate-400 hover:text-white border border-transparent'
                      }`}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

        {/* TAB 1: Demerit Policy */}
        {activeTab === 'demerit' && (
          <motion.div
            key="tab-demerit"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl bg-slate-900/60 border border-slate-800 p-6 sm:p-8 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-1">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Standardized Governance Framework
              </span>
              <h3 className="text-lg font-semibold text-slate-100">
                Accountability Standing &amp; Proportionality Policy
              </h3>
              <p className="text-xs text-slate-400">
                Demerit Depreciation &amp; Disciplinary Protocols
              </p>
            </div>

            {/* Principle 1 */}
            <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-4 flex flex-col gap-1.5">
              <span className="text-[11px] text-sky-400 font-semibold uppercase">Principle 1</span>
              <h4 className="text-xs font-semibold text-slate-200">
                Non-Linear Demerit Proportionality
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Demerit points are <strong className="text-slate-200">not directly 1:1 proportional to appreciation points</strong>. Earning 100 appreciation points and subsequently receiving 5 demerit points does <em>not</em> result in a simple net score of 95 points.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Instead, demerit points carry <strong className="text-slate-200">variable proportionality based on the operational importance and seriousness of the assigned responsibility</strong>. For critical assignments or high-impact commitments, 1 demerit point may correspond to a deduction of <strong className="text-slate-200">up to 5 appreciation points</strong>.
              </p>
            </div>

            {/* Principle 2: Progressive Multiplier Tiers Table */}
            <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-4 flex flex-col gap-2">
              <span className="text-[11px] text-slate-300 font-semibold uppercase">Principle 2</span>
              <h4 className="text-xs font-semibold text-slate-200">Progressive Multiplier Tiers</h4>
              <p className="text-xs text-slate-400">
                As negative points accumulate, the system automatically escalates the depreciation frequency across distinct penalty tiers:
              </p>
              <div className="overflow-x-auto mt-1">
                <table className="w-full text-left text-xs font-mono-tabular">
                  <thead>
                    <tr className="bg-slate-900 text-slate-300 border-b border-slate-800">
                      <th className="p-2.5 font-semibold">Penalty Tier</th>
                      <th className="p-2.5 font-semibold">Cumulative Negative Points</th>
                      <th className="p-2.5 font-semibold">Depreciation Multiplier</th>
                      <th className="p-2.5 font-semibold">Net Deductive Impact</th>
                      <th className="p-2.5 font-semibold">Standing Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    <tr className="hover:bg-slate-900/40">
                      <td className="p-2.5 font-medium text-slate-200">Tier 1 (Base)</td>
                      <td className="p-2.5 text-slate-400">1 to 10 points</td>
                      <td className="p-2.5 text-sky-400 font-medium">2x Multiplier</td>
                      <td className="p-2.5 text-slate-400">1 demerit reduces 2 appreciation points</td>
                      <td className="p-2.5 text-emerald-400 font-medium">Normal Active</td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="p-2.5 font-medium text-slate-200">Tier 2 (Elevated)</td>
                      <td className="p-2.5 text-slate-400">11 to 15 points</td>
                      <td className="p-2.5 text-slate-300 font-medium">3x Multiplier</td>
                      <td className="p-2.5 text-slate-400">1 demerit reduces 3 appreciation points</td>
                      <td className="p-2.5 text-amber-400 font-medium">Advisory Watch</td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="p-2.5 font-medium text-slate-200">Tier 3 (Critical)</td>
                      <td className="p-2.5 text-slate-400">16 to 31 points</td>
                      <td className="p-2.5 text-rose-400 font-medium">4x+ Multiplier</td>
                      <td className="p-2.5 text-slate-400">
                        1 demerit reduces 4+ appreciation points (accelerated)
                      </td>
                      <td className="p-2.5 text-rose-400 font-medium">Strict Probation</td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="p-2.5 font-medium text-rose-400">Tier 4 (Actionable)</td>
                      <td className="p-2.5 text-rose-400 font-semibold">32+ points</td>
                      <td className="p-2.5 text-rose-400 font-medium">Disciplinary Review</td>
                      <td className="p-2.5 text-slate-400">Full standing suspension</td>
                      <td className="p-2.5 text-rose-300 font-semibold">Subject to Termination</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Principle 3 */}
            <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-4 flex flex-col gap-1.5">
              <span className="text-[11px] text-rose-400 font-semibold uppercase">Principle 3</span>
              <h4 className="text-xs font-semibold text-slate-200">
                32-Point Disciplinary Review &amp; Potential Termination
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Any member who accumulates a cumulative total of <strong className="text-slate-200">32 or more negative points</strong> is immediately placed under <strong className="text-slate-200">Administrative Conduct Review</strong>.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Continuous accumulation of non-disciplinary points reflects repeated unfulfilled responsibilities or unaddressed procedural violations, and may lead to <strong className="text-slate-200">formal termination and revocation of community privileges, badges, and committee tenure</strong>.
              </p>
            </div>

            {/* Principle 4 */}
            <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-4 flex flex-col gap-1.5">
              <span className="text-[11px] text-emerald-400 font-semibold uppercase">Principle 4</span>
              <h4 className="text-xs font-semibold text-slate-200">
                Mandatory Daily Tracker Reporting &amp; Advance Leave Protocol
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Active visibility is foundational to peer leadership. <strong className="text-slate-200">Daily tracker updates are strictly mandatory for all active team members:</strong>
              </p>
              <ul className="flex flex-col gap-1.5 mt-1 text-xs text-slate-400">
                <li>
                  <strong className="text-slate-300">Daily Lead Briefing:</strong> You must inform your assigned team lead of your activities for that day — <em>even if you had zero output on that specific day</em>. Transparent communication is always respected.
                </li>
                <li>
                  <strong className="text-slate-300">Advance Notice for Unavailability:</strong> If you anticipate being unavailable or taking leave for <strong className="text-slate-200">2 to 3 consecutive days</strong>, you are required to inform your team lead in advance so the tracker can be officially updated with an excused mark.
                </li>
                <li>
                  <strong className="text-slate-300">Automated Negative Marking:</strong> If your tracker entry remains blank or unreported for any working day without verified prior notice, an <strong className="text-slate-200">automated system-generated negative marking</strong> is registered against your accountability record.
                </li>
              </ul>
            </div>

            {/* Principle 5 */}
            <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-4 flex flex-col gap-1.5">
              <span className="text-[11px] text-sky-400 font-semibold uppercase">Principle 5</span>
              <h4 className="text-xs font-semibold text-slate-200">
                Grievance Redressal &amp; Direct Personal Appeal
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                InteractUp maintains a 100% fair, transparent, and empathetic community culture. <strong className="text-slate-200">You always have the right of appeal:</strong>
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                If you believe any system demerit point was assigned in error, due to a technical glitch, or without proper context, <strong className="text-slate-200">you can directly and personally reach out to the Admin, your President, or Secretary</strong>.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Your concern will be evaluated objectively during executive audit sessions, and if verified, the negative point will be formally revoked and all depreciated points restored to your profile immediately.
              </p>
              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPolicyAcknowledged(true);
                    soundFX.playSuccess();
                  }}
                  className={`interactive-btn inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors ${
                    policyAcknowledged
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                      : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
                  }`}
                >
                  {policyAcknowledged && <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>
                    {policyAcknowledged ? 'Policy Acknowledged' : 'Understood & Acknowledge'}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: Team Leaderboard & Citations */}
        {activeTab === 'leaderboard' && (
          <motion.div
            key="tab-leaderboard"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl bg-slate-900/60 border border-slate-800 p-6 sm:p-8 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-1">
              <span className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold">
                Leadership Board
              </span>
              <h3 className="text-lg font-semibold text-slate-100">Team Appreciation Leaderboard</h3>
              <p className="text-xs text-slate-400">
                Celebrating member ownership, consistency, and active contributions across InteractUp cohorts.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono-tabular">
                <thead>
                  <tr className="bg-slate-900 text-slate-300 border-b border-slate-800">
                    <th className="p-2.5 font-semibold">Rank</th>
                    <th className="p-2.5 font-semibold">Member Name</th>
                    <th className="p-2.5 font-semibold">Appreciation Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {sortedLeaderboard.map((member, index) => (
                    <tr key={member.id} className="hover:bg-slate-900/40">
                      <td className="p-2.5 font-medium text-sky-400">#{index + 1}</td>
                      <td className="p-2.5 font-medium text-slate-200 font-sans">
                        {member.name} ({member.role})
                      </td>
                      <td className="p-2.5 text-emerald-400 font-semibold">{member.points} pts</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Recognition & Appreciation Logs Bin */}
            <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold text-slate-200">
                  Recognition &amp; Appreciation Logs Bin
                </h4>
                <span className="text-xs text-slate-400 font-mono-tabular">
                  {citations.length} {citations.length === 1 ? 'Citation' : 'Citations'}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Live public ledger of verified appreciation citations and earned contribution milestones across the community.
              </p>
              {citations.length === 0 ? (
                <div className="rounded bg-slate-900/60 border border-slate-800/60 p-3 text-center text-slate-500 text-xs">
                  No citations recorded in current session buffer. Verified awards reflect continuously.
                </div>
              ) : (
                <div className="flex flex-col gap-2 mt-1">
                  {citations.map((c) => (
                    <div
                      key={c.id}
                      className="rounded bg-slate-900/60 border border-slate-800/60 p-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <span className="font-semibold text-slate-200">{c.memberName}</span>
                        <span className="text-slate-400"> — {c.reason}</span>
                      </div>
                      <div className="flex items-center gap-3 text-[11px] font-mono-tabular">
                        <span className="text-emerald-400 font-semibold">+{c.points} pts</span>
                        <span className="text-slate-500">{c.timestamp}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Confidentiality Notice */}
            <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-3.5 flex items-center gap-2.5">
              <Lock className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              <p className="text-xs text-slate-400">
                <strong className="text-slate-200">Confidentiality Notice:</strong> Individual accountability audit records (system demerits) are strictly confidential and visible only to respective members inside their personal profile.
              </p>
            </div>
          </motion.div>
        )}

        {/* TAB 3: Tasks & Peer Reviews */}
        {activeTab === 'tasks' && (
          <motion.div
            key="tab-tasks"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl bg-slate-900/60 border border-slate-800 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {/* Available Appreciation Tasks */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="text-sm font-semibold text-slate-100">Available Appreciation Tasks</h3>
                <p className="text-xs text-slate-400">
                  Select tasks to earn appreciation points. Once claimed, the task is marked active on your portal.
                </p>
              </div>

              <div className="flex flex-col gap-2.5">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className={`rounded-lg border p-3.5 flex items-center justify-between gap-3 transition-colors ${
                      task.claimed
                        ? 'bg-emerald-950/20 border-emerald-500/30'
                        : 'bg-slate-950/70 border-slate-800'
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="text-xs font-medium text-slate-200">{task.title}</span>
                      <span className="text-[11px] text-emerald-400 font-semibold font-mono-tabular">
                        +{task.points} Appreciation Points
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={task.claimed}
                      onClick={() => onClaimTask(task.id)}
                      className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        task.claimed
                          ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 cursor-default'
                          : 'bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200'
                      }`}
                    >
                      {task.claimed ? 'Claimed' : 'Claim Task'}
                    </button>
                  </div>
                ))}
              </div>

              <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-3.5">
                <h4 className="text-xs font-medium text-slate-200">Your Claimed Tasks &amp; Status</h4>
                <p className="text-[11px] text-slate-400">
                  Review tasks you applied for and teammate collaboration status.
                </p>
                {claimedTasks.length === 0 ? (
                  <div className="mt-2 rounded bg-slate-900/60 border border-slate-800/60 p-2.5 text-slate-500 text-xs text-center">
                    0 Active claimed tasks in current term.
                  </div>
                ) : (
                  <div className="mt-2 flex flex-col gap-2">
                    {claimedTasks.map((t) => (
                      <div
                        key={t.id}
                        className="rounded bg-slate-900/60 border border-emerald-500/25 p-2.5 flex items-center justify-between text-xs"
                      >
                        <span className="text-emerald-300 font-medium">{t.title}</span>
                        <span className="text-[11px] text-slate-400 font-mono-tabular">
                          +{t.points} pts · {t.claimedAt}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Rate a Teammate */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="text-sm font-semibold text-slate-100">Rate a Teammate</h3>
                <p className="text-xs text-slate-400">
                  Confidential peer review. Only the Master Admin can inspect this feedback.
                </p>
              </div>

              <form
                onSubmit={handleReviewSubmit}
                className="rounded-lg bg-slate-950/70 border border-slate-800 p-4 flex flex-col gap-3"
              >
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] text-slate-300" htmlFor="review-member-select">
                    Select Committee Member *
                  </label>
                  <select
                    id="review-member-select"
                    value={reviewMember}
                    onChange={(e) => setReviewMember(e.target.value)}
                    className="rounded bg-slate-900 border border-slate-800 p-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                  >
                    <option value="">Select Member...</option>
                    {sortedLeaderboard.map((m) => (
                      <option key={m.id} value={`${m.name} (${m.role})`}>
                        {m.name} ({m.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[11px] text-slate-300" htmlFor="review-project-input">
                    Project / Initiative Worked Together On *
                  </label>
                  <input
                    id="review-project-input"
                    type="text"
                    value={reviewProject}
                    onChange={(e) => setReviewProject(e.target.value)}
                    placeholder="e.g. Immersion Delhi Sprints"
                    className="rounded bg-slate-900 border border-slate-800 p-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[11px] text-slate-300">Star Rating (out of 5) *</span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((starValue) => (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() => setReviewRating(starValue)}
                        aria-label={`Rate ${starValue} out of 5`}
                        className="p-0.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                      >
                        <Star
                          className={`w-4 h-4 transition-colors ${
                            starValue <= reviewRating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-600'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs text-slate-400 ml-2 font-mono-tabular">
                      {RATING_LABELS[reviewRating]}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[11px] text-slate-300" htmlFor="review-feedback-input">
                    Feedback &amp; Description (Mandatory) *
                  </label>
                  <textarea
                    id="review-feedback-input"
                    rows={2}
                    value={reviewFeedback}
                    onChange={(e) => setReviewFeedback(e.target.value)}
                    placeholder="Describe their accountability, communication, and contribution..."
                    className="rounded bg-slate-900 border border-slate-800 p-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                  />
                </div>

                {reviewError && (
                  <p className="text-xs text-rose-400" role="alert">
                    {reviewError}
                  </p>
                )}

                <button
                  type="submit"
                  className="rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-200 hover:text-white transition-colors"
                >
                  Submit Confidential Peer Review
                </button>

                {reviewSuccess && (
                  <div className="rounded bg-emerald-500/10 border border-emerald-500/20 p-2 text-center text-xs text-emerald-400 font-medium">
                    Peer review submitted to Master Admin!
                  </div>
                )}
              </form>

              <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-3.5">
                <h4 className="text-xs font-medium text-slate-200">Your Submitted Reviews</h4>
                <p className="text-[11px] text-slate-400">
                  Keep track of teammates you have rated this term.
                </p>
                {reviews.length === 0 ? (
                  <div className="mt-2 rounded bg-slate-900/60 border border-slate-800/60 p-2.5 text-slate-500 text-xs text-center">
                    0 Reviews submitted in this term window.
                  </div>
                ) : (
                  <div className="mt-2 flex flex-col gap-2">
                    {reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="rounded bg-slate-900/60 border border-slate-800/60 p-2.5 text-xs flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-slate-200">{rev.memberName}</span>
                          <span className="text-amber-400 font-mono-tabular">{rev.rating}/5</span>
                        </div>
                        <span className="text-[11px] text-slate-400">{rev.project}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 4: Master Admin Console Preview */}
        {activeTab === 'admin' && (
          <motion.div
            key="tab-admin"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl bg-slate-900/60 border border-slate-800 p-6 sm:p-8 flex flex-col gap-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-slate-100">Master Admin Console</h3>
                <p className="text-xs text-slate-400">
                  Manage appreciation points, core committee directory, tenures, competitions, and security settings.
                </p>
              </div>
              {adminToast && (
                <div
                  role="status"
                  className="rounded-md bg-sky-500/15 border border-sky-500/30 px-3 py-1.5 text-xs text-sky-300 font-medium"
                >
                  {adminToast}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Add Team Member */}
              <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-4 flex flex-col gap-2.5">
                <h4 className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                  <UserPlus className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                  <span>Add Team Member</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newMemberName}
                    onChange={(e) => setNewMemberName(e.target.value)}
                    placeholder="Member Name"
                    className="rounded bg-slate-900 border border-slate-800 p-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                  />
                  <input
                    type="number"
                    value={newMemberPoints}
                    onChange={(e) => setNewMemberPoints(e.target.value)}
                    placeholder="Initial Appreciation Points"
                    className="rounded bg-slate-900 border border-slate-800 p-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddMemberSubmit}
                  className="rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 hover:text-white mt-1 transition-colors"
                >
                  Add to Leaderboard
                </button>
              </div>

              {/* Award Appreciation Points & Citation */}
              <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-4 flex flex-col gap-2.5">
                <h4 className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Award Appreciation Points &amp; Citation</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={awardMember}
                    onChange={(e) => setAwardMember(e.target.value)}
                    placeholder="Candidate / Member"
                    className="rounded bg-slate-900 border border-slate-800 p-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                  />
                  <input
                    type="number"
                    value={awardPoints}
                    onChange={(e) => setAwardPoints(e.target.value)}
                    placeholder="Points to Credit (e.g. 10, 25)"
                    className="rounded bg-slate-900 border border-slate-800 p-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                  />
                </div>
                <input
                  type="text"
                  value={awardReason}
                  onChange={(e) => setAwardReason(e.target.value)}
                  placeholder="Official Citation / Reason for Recognition *"
                  className="rounded bg-slate-900 border border-slate-800 p-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                />
                <button
                  type="button"
                  onClick={handleAwardSubmit}
                  className="rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 hover:text-white mt-1 transition-colors"
                >
                  Award Appreciation Points
                </button>
              </div>

              {/* Assign System Demerit Points */}
              <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-4 flex flex-col gap-2.5">
                <h4 className="text-xs font-semibold text-rose-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Assign System Demerit Points (Negative Points)</span>
                </h4>
                <p className="text-[11px] text-slate-400">
                  Issue negative points. Tracked independently; does not deduct appreciation directly.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={demeritMember}
                    onChange={(e) => setDemeritMember(e.target.value)}
                    placeholder="Select Members"
                    className="rounded bg-slate-900 border border-slate-800 p-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                  />
                  <input
                    type="number"
                    value={demeritPoints}
                    onChange={(e) => setDemeritPoints(e.target.value)}
                    placeholder="Demerit Points (e.g. 1, 2, 6)"
                    className="rounded bg-slate-900 border border-slate-800 p-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                  />
                </div>
                <input
                  type="text"
                  value={demeritReason}
                  onChange={(e) => setDemeritReason(e.target.value)}
                  placeholder="System Notice Reason / Cause / Infraction *"
                  className="rounded bg-slate-900 border border-slate-800 p-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                />
                <button
                  type="button"
                  onClick={handleDemeritSubmit}
                  className="rounded bg-rose-600/90 hover:bg-rose-600 border border-rose-600 px-3 py-2 text-xs font-medium text-white mt-1 transition-colors"
                >
                  Issue System Demerit to Selected Members
                </button>
              </div>

              {/* Issue Official Member Warning */}
              <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-4 flex flex-col gap-2.5">
                <h4 className="text-xs font-semibold text-amber-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Issue Official Member Warning</span>
                </h4>
                <p className="text-[11px] text-slate-400">
                  Dispatched directly in advisory alert log without altering points.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={warningMember}
                    onChange={(e) => setWarningMember(e.target.value)}
                    placeholder="Select Members"
                    className="rounded bg-slate-900 border border-slate-800 p-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                  />
                  <select
                    value={warningCategory}
                    onChange={(e) => setWarningCategory(e.target.value)}
                    className="rounded bg-slate-900 border border-slate-800 p-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                  >
                    <option>Operational Advisory</option>
                    <option>Meeting Attendance &amp; Punctuality Warning</option>
                    <option>Task Delay &amp; Deadline Advisory</option>
                    <option>Communication &amp; Team Sync Advisory</option>
                    <option>Conduct &amp; Procedural Notice</option>
                    <option>Formal Performance Notice</option>
                  </select>
                </div>
                <input
                  type="text"
                  value={warningMessage}
                  onChange={(e) => setWarningMessage(e.target.value)}
                  placeholder="Warning Notice Message / Cause *"
                  className="rounded bg-slate-900 border border-slate-800 p-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                />
                <button
                  type="button"
                  onClick={handleWarningSubmit}
                  className="rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-2 text-xs font-medium text-amber-300 mt-1 transition-colors"
                >
                  Issue Official Warning to Selected Members
                </button>
              </div>
            </div>

            {/* Passcode & Sync */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-4 flex flex-col gap-2.5">
                <h4 className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                  <span>Update System Access Passcodes</span>
                </h4>
                <input
                  type="password"
                  value={teamPasscode}
                  onChange={(e) => setTeamPasscode(e.target.value)}
                  placeholder="Team Password (for Leaderboard)"
                  className="rounded bg-slate-900 border border-slate-800 p-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                />
                <input
                  type="password"
                  value={adminPasscode}
                  onChange={(e) => setAdminPasscode(e.target.value)}
                  placeholder="Secret Admin Master Password"
                  className="rounded bg-slate-900 border border-slate-800 p-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                />
                <button
                  type="button"
                  onClick={handlePasscodeSubmit}
                  className="rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 mt-1 transition-colors"
                >
                  Save Passcodes
                </button>
              </div>

              <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-4 flex flex-col justify-between gap-3">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                      <CloudUpload className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Live State Sync &amp; Snapshot</span>
                    </h4>
                    <span className="text-[11px] text-emerald-400 font-medium">Local Sync Ready</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Persist leaderboard edits, citations, demerits, warnings, and offer letter requests across sessions or export a JSON backup snapshot.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSaveToStorage();
                      showAdminToast('Community governance state saved locally.');
                    }}
                    className="rounded bg-sky-500 hover:bg-sky-400 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors"
                  >
                    Save &amp; Update Live Site
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyBackup}
                    className="inline-flex items-center gap-1.5 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:text-white transition-colors"
                  >
                    {copiedBackup ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">Backup Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Backup Export Code</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Live Audit Queues (Offer Requests / Demerits / Warnings) */}
            {(offerRequests.length > 0 || demeritLogs.length > 0 || warnings.length > 0) && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-800/80">
                <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-3.5">
                  <h5 className="text-xs font-semibold text-slate-200 mb-2">
                    Offer Letter Queue ({offerRequests.length})
                  </h5>
                  {offerRequests.length === 0 ? (
                    <p className="text-[11px] text-slate-500">No pending requests.</p>
                  ) : (
                    <ul className="flex flex-col gap-1.5 text-[11px] text-slate-300">
                      {offerRequests.map((req) => (
                        <li key={req.id} className="truncate">
                          {req.email} · <span className="text-slate-500">{req.submittedAt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-3.5">
                  <h5 className="text-xs font-semibold text-rose-400 mb-2">
                    Demerit Audit Log ({demeritLogs.length})
                  </h5>
                  {demeritLogs.length === 0 ? (
                    <p className="text-[11px] text-slate-500">No demerits logged.</p>
                  ) : (
                    <ul className="flex flex-col gap-1.5 text-[11px] text-slate-300">
                      {demeritLogs.map((d) => (
                        <li key={d.id}>
                          {d.memberName} (-{d.points}) · <span className="text-slate-400">{d.reason}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-3.5">
                  <h5 className="text-xs font-semibold text-amber-400 mb-2">
                    Advisory Warnings ({warnings.length})
                  </h5>
                  {warnings.length === 0 ? (
                    <p className="text-[11px] text-slate-500">No active warnings.</p>
                  ) : (
                    <ul className="flex flex-col gap-1.5 text-[11px] text-slate-300">
                      {warnings.map((w) => (
                        <li key={w.id}>
                          {w.memberName} · <span className="text-slate-400">{w.category}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
