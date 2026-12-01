import React, { useEffect, useState } from 'react';
import {
  X,
  FileText,
  Handshake,
  Calendar,
  Landmark,
  KeyRound,
  Award,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ModalState } from '../types/interactup';
import { IMMERSION_SCHEDULE, WHATSAPP_OFFICIAL_URL, WHATSAPP_VOLUNTEER_URL } from '../data/initialData';
import { soundFX } from '../utils/soundEffects';

interface ModalsProps {
  modals: ModalState;
  onCloseAll: () => void;
  onSubmitOfferLetter: (email: string) => void;
  onBookFluencySlot: (name: string, email: string, daySlot: string) => void;
  onLogin: (passcode: string) => { ok: boolean; roleName?: string };
  onLogout: () => void;
  sessionRole: 'guest' | 'team' | 'admin';
  sessionName: string;
}

export const Modals: React.FC<ModalsProps> = ({
  modals,
  onCloseAll,
  onSubmitOfferLetter,
  onBookFluencySlot,
  onLogin,
  onLogout,
  sessionRole,
  sessionName,
}) => {
  const [offerEmail, setOfferEmail] = useState('');
  const [offerSubmitted, setOfferSubmitted] = useState(false);

  const [slotName, setSlotName] = useState('');
  const [slotEmail, setSlotEmail] = useState('');
  const [slotDay, setSlotDay] = useState('Monday · 8:00 PM IST');
  const [slotBooked, setSlotBooked] = useState(false);

  const [loginPasscode, setLoginPasscode] = useState('');
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseAll();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onCloseAll]);

  const anyOpen =
    modals.offerLetter ||
    modals.volInquiry ||
    modals.slotBooking ||
    modals.immersionPage ||
    modals.teamLogin ||
    modals.certificatePreview !== null ||
    modals.galleryItem !== null ||
    modals.policyModal !== null;

  if (!anyOpen) return null;

  const handleOfferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerEmail.trim()) return;
    onSubmitOfferLetter(offerEmail.trim());
    setOfferSubmitted(true);
    setOfferEmail('');
    soundFX.playSuccess();
    setTimeout(() => {
      setOfferSubmitted(false);
    }, 3500);
  };

  const handleSlotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!slotName.trim() || !slotEmail.trim()) return;
    onBookFluencySlot(slotName.trim(), slotEmail.trim(), slotDay);
    setSlotBooked(true);
    setSlotName('');
    setSlotEmail('');
    soundFX.playSuccess();
    setTimeout(() => {
      setSlotBooked(false);
      onCloseAll();
    }, 1800);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onLogin(loginPasscode.trim());
    if (!res.ok) {
      setLoginError('Invalid passcode. Try "team2026" for Team Portal or "admin2026" for Admin.');
      soundFX.playWarning();
      return;
    }
    setLoginError('');
    setLoginPasscode('');
    soundFX.playSuccess();
    onCloseAll();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.16 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCloseAll();
      }}
      role="dialog"
      aria-modal="true"
    >
      {/* MODAL 1: Request Official Offer Letter */}
      {modals.offerLetter && (
        <div className="w-full max-w-lg rounded-xl bg-slate-900 border border-slate-800 p-6 shadow-2xl flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-sky-400" aria-hidden="true" />
              <h3 className="text-base font-semibold text-slate-100">Request Official Offer Letter</h3>
            </div>
            <button
              type="button"
              onClick={onCloseAll}
              aria-label="Close modal"
              className="text-slate-400 hover:text-white p-1 rounded"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Enter your official email address below. Your request will reflect directly in the{' '}
            <strong className="text-slate-200">Admin Executive Console</strong>, and our office will dispatch your official tenure offer letter promptly.
          </p>
          <form onSubmit={handleOfferSubmit} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-slate-300" htmlFor="offer-email-input">
                Your Official Email Address *
              </label>
              <input
                id="offer-email-input"
                type="email"
                required
                value={offerEmail}
                onChange={(e) => setOfferEmail(e.target.value)}
                placeholder="builder@university.edu"
                className="rounded-lg bg-slate-950 border border-slate-800 p-2.5 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
              />
            </div>
            <button
              type="submit"
              className="rounded-md bg-sky-500 hover:bg-sky-400 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors"
            >
              Submit Request to Admin Portal
            </button>
          </form>
          {offerSubmitted && (
            <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-2.5 text-center text-xs text-emerald-400 font-medium">
              Request logged and queued inside Admin Executive Console.
            </div>
          )}
        </div>
      )}

      {/* MODAL 2: Confirm Volunteering Inquiry */}
      {modals.volInquiry && (
        <div className="w-full max-w-md rounded-xl bg-slate-900 border border-slate-800 p-6 shadow-2xl flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Handshake className="w-5 h-5 text-sky-400" aria-hidden="true" />
              <h3 className="text-base font-semibold text-slate-100">Confirm Volunteering Inquiry</h3>
            </div>
            <button
              type="button"
              onClick={onCloseAll}
              aria-label="Close modal"
              className="text-slate-400 hover:text-white p-1 rounded"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Are you sure you want to proceed to WhatsApp (<strong className="text-slate-200">+91 83838 48516</strong>) to apply for volunteering with the NGO and joining the National Core Committee?
          </p>
          <div className="rounded-lg bg-slate-950 border border-slate-800 p-3 flex flex-col gap-1">
            <span className="text-[11px] text-slate-500 uppercase font-semibold">
              Pre-filled WhatsApp Message
            </span>
            <p className="text-xs text-slate-300 italic">
              &ldquo;I want to volunteer for the NGO, please let me know if there is any space and also let me know Round 1 of selection process.&rdquo;
            </p>
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onCloseAll}
              className="rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3.5 py-2 text-xs text-slate-300 hover:text-white"
            >
              Cancel
            </button>
            <a
              href={WHATSAPP_VOLUNTEER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group interactive-btn inline-flex items-center gap-1.5 rounded-md bg-sky-500 hover:bg-sky-400 px-3.5 py-2 text-xs font-semibold text-slate-950"
            >
              <span>Yes, Proceed to WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {/* MODAL 3: Book Fluency Slot Allocation */}
      {modals.slotBooking && (
        <div className="w-full max-w-md rounded-xl bg-slate-900 border border-slate-800 p-6 shadow-2xl flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Calendar className="w-5 h-5 text-sky-400" aria-hidden="true" />
              <h3 className="text-base font-semibold text-slate-100">
                Book Mrs. Shukla&apos;s Fluency Slot
              </h3>
            </div>
            <button
              type="button"
              onClick={onCloseAll}
              aria-label="Close modal"
              className="text-slate-400 hover:text-white p-1 rounded"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Reserve one of the remaining seats in the 4-person intensive impromptu speaking and operations coaching cohort.
          </p>
          <form onSubmit={handleSlotSubmit} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-slate-300" htmlFor="slot-name">
                Full Name *
              </label>
              <input
                id="slot-name"
                type="text"
                required
                value={slotName}
                onChange={(e) => setSlotName(e.target.value)}
                placeholder="Your full name"
                className="rounded-lg bg-slate-950 border border-slate-800 p-2.5 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-slate-300" htmlFor="slot-email">
                Email Address *
              </label>
              <input
                id="slot-email"
                type="email"
                required
                value={slotEmail}
                onChange={(e) => setSlotEmail(e.target.value)}
                placeholder="you@campus.edu"
                className="rounded-lg bg-slate-950 border border-slate-800 p-2.5 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-slate-300" htmlFor="slot-day">
                Preferred Batch Timing
              </label>
              <select
                id="slot-day"
                value={slotDay}
                onChange={(e) => setSlotDay(e.target.value)}
                className="rounded-lg bg-slate-950 border border-slate-800 p-2.5 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
              >
                <option>Monday · 8:00 PM IST</option>
                <option>Wednesday · 8:00 PM IST</option>
              </select>
            </div>
            <button
              type="submit"
              className="rounded-md bg-sky-500 hover:bg-sky-400 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors"
            >
              Confirm Slot Reservation
            </button>
          </form>
          {slotBooked && (
            <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-2.5 text-center text-xs text-emerald-400 font-medium">
              Slot confirmed! Remaining batch availability updated.
            </div>
          )}
        </div>
      )}

      {/* MODAL 4: University Immersion Program New Delhi Full Page */}
      {modals.immersionPage && (
        <div className="w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl flex flex-col gap-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold">
                Featured Immersion Chapter
              </span>
              <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
                <Landmark className="w-5 h-5 text-sky-400" aria-hidden="true" />
                <span>University Immersion Program · New Delhi Edition</span>
              </h3>
              <p className="text-xs text-slate-400">
                Institutional Experiential Learning · Pedagogy, Market Sprints, Mind Games &amp; Cultural Immersion
              </p>
            </div>
            <button
              type="button"
              onClick={onCloseAll}
              aria-label="Close modal"
              className="text-slate-400 hover:text-white p-1 rounded"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {IMMERSION_SCHEDULE.map((item) => (
              <div
                key={item.day}
                className="rounded-lg bg-slate-950/80 border border-slate-800 p-4 flex flex-col gap-1.5"
              >
                <span className="text-[11px] font-semibold text-sky-400 uppercase font-mono-tabular">
                  {item.day}
                </span>
                <h4 className="text-sm font-semibold text-slate-100">{item.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="text-xs text-slate-300">
              Open to undergraduate, MBA, CA, and engineering students across India. 100% free cohort registration.
            </div>
            <a
              href={WHATSAPP_OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group interactive-btn inline-flex items-center gap-1.5 rounded-md bg-sky-500 hover:bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 shrink-0"
            >
              <span>Request Chapter Pass</span>
              <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {/* MODAL 5: Team Login */}
      {modals.teamLogin && (
        <div className="w-full max-w-md rounded-xl bg-slate-900 border border-slate-800 p-6 shadow-2xl flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <KeyRound className="w-5 h-5 text-sky-400" aria-hidden="true" />
              <h3 className="text-base font-semibold text-slate-100">
                {sessionRole === 'guest' ? 'Committee & Admin Login' : 'Active Session'}
              </h3>
            </div>
            <button
              type="button"
              onClick={onCloseAll}
              aria-label="Close modal"
              className="text-slate-400 hover:text-white p-1 rounded"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {sessionRole === 'guest' ? (
            <>
              <p className="text-xs text-slate-400 leading-relaxed">
                Enter your committee team passcode or master admin key. Demo passcodes:{' '}
                <code className="text-sky-400">team2026</code> or{' '}
                <code className="text-sky-400">admin2026</code>.
              </p>
              <form onSubmit={handleLoginSubmit} className="flex flex-col gap-3">
                <input
                  type="password"
                  value={loginPasscode}
                  onChange={(e) => setLoginPasscode(e.target.value)}
                  placeholder="Enter access passcode"
                  required
                  className="rounded-lg bg-slate-950 border border-slate-800 p-2.5 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                />
                {loginError && (
                  <p className="text-xs text-rose-400" role="alert">
                    {loginError}
                  </p>
                )}
                <button
                  type="submit"
                  className="rounded-md bg-sky-500 hover:bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors"
                >
                  Unlock Portal Access
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3.5 flex items-center gap-2.5 text-xs text-emerald-300">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Signed in as <strong>{sessionName}</strong> ({sessionRole.toUpperCase()})
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onCloseAll();
                }}
                className="rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODAL 6: Verified Certificate Preview */}
      {modals.certificatePreview && (
        <div className="w-full max-w-lg rounded-xl bg-slate-900 border border-slate-700 p-6 shadow-2xl flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-sky-400" aria-hidden="true" />
              <h3 className="text-base font-semibold text-slate-100">
                Verified Achievement Certificate
              </h3>
            </div>
            <button
              type="button"
              onClick={onCloseAll}
              aria-label="Close modal"
              className="text-slate-400 hover:text-white p-1 rounded"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="rounded-lg bg-slate-950 border border-slate-800 p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-slate-400">
              <span>InteractUp Leadership Ecosystem</span>
              <span className="text-emerald-400 inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                Verified
              </span>
            </div>
            <h4 className="font-display text-xl font-bold text-white">
              {modals.certificatePreview.title}
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Awarded for achieving {modals.certificatePreview.winsRequired}+ consecutive fluency showcase wins under the InteractUp Streak Ladder ({modals.certificatePreview.rankLabel} Tier).
            </p>
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono-tabular">
              <span className="text-slate-400">Verification ID</span>
              <span className="text-sky-400 font-semibold">
                {modals.certificatePreview.certificateId}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 7: Gallery Lightbox */}
      {modals.galleryItem && (
        <div className="w-full max-w-2xl rounded-xl bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl flex flex-col">
          {modals.galleryItem.imageUrl && (
            <div className="h-72 w-full bg-slate-950">
              <img
                src={modals.galleryItem.imageUrl}
                alt={modals.galleryItem.imageAlt || modals.galleryItem.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          )}
          <div className="p-6 flex flex-col gap-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold">
                  {modals.galleryItem.chapter} · {modals.galleryItem.category}
                </span>
                <h3 className="text-lg font-semibold text-white mt-0.5">
                  {modals.galleryItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onCloseAll}
                aria-label="Close modal"
                className="text-slate-400 hover:text-white p-1 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {modals.galleryItem.summary}
            </p>
            <div className="text-xs text-slate-400 pt-2 border-t border-slate-800 flex items-center gap-3">
              <span>{modals.galleryItem.date}</span>
              <span aria-hidden="true">·</span>
              <span>{modals.galleryItem.attendees}</span>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 8: Student Code of Conduct / Privacy Notice */}
      {modals.policyModal && (
        <div className="w-full max-w-lg rounded-xl bg-slate-900 border border-slate-800 p-6 shadow-2xl flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-100">
              {modals.policyModal === 'conduct'
                ? 'Student Code of Conduct'
                : 'Privacy & Community Data Notice'}
            </h3>
            <button
              type="button"
              onClick={onCloseAll}
              aria-label="Close modal"
              className="text-slate-400 hover:text-white p-1 rounded"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          {modals.policyModal === 'conduct' ? (
            <div className="flex flex-col gap-2.5 text-xs text-slate-300 leading-relaxed">
              <p>
                InteractUp operates on a strict zero-ego, peer-respect charter across all digital cohorts and offline city chapters.
              </p>
              <p>
                Participants commit to constructive critique during impromptu speech diagnostics, punctual attendance for booked fluency slots, and confidentiality within Connect Circle wellness sessions.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5 text-xs text-slate-300 leading-relaxed">
              <p>
                Your microphone audio inside the 30-Second Speaker Booth is processed strictly in-browser for real-time cadence diagnostics and is never stored on external servers.
              </p>
              <p>
                Individual accountability records, peer reviews, and demerit logs remain confidential and are accessible only to the member and authorized governance leads.
              </p>
            </div>
          )}
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={onCloseAll}
              className="rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};
