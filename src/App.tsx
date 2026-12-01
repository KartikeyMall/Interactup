import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AppreciationTask,
  CitationLog,
  DemeritLog,
  GovernanceTabId,
  LeaderboardMember,
  ModalState,
  OfferLetterRequest,
  PeerReview,
  SpeechDiagnosticState,
  StudioTabId,
  WarningNotice,
} from './types/interactup';
import {
  IMPROMPTU_TOPICS,
  INITIAL_LEADERBOARD,
  INITIAL_TASKS,
} from './data/initialData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PillarsSection } from './components/PillarsSection';
import { UpskillToolsSection } from './components/UpskillToolsSection';
import { GalleryAndAnnouncements } from './components/GalleryAndAnnouncements';
import { CoCreationHubs } from './components/CoCreationHubs';
import { CommitteeAndCareerVault } from './components/CommitteeAndCareerVault';
import { GovernancePortal } from './components/GovernancePortal';
import { Footer } from './components/Footer';
import { Modals } from './components/Modals';
import { CornerChatbot } from './components/CornerChatbot';
import { soundFX } from './utils/soundEffects';

const STORAGE_KEY = 'interactup_portal_state_v1';
const BASELINE_WAVEFORM = [42, 72, 32, 88, 56, 78, 46, 82, 50, 74, 38, 68, 30];

interface PersistedState {
  leaderboard: LeaderboardMember[];
  citations: CitationLog[];
  demeritLogs: DemeritLog[];
  warnings: WarningNotice[];
  tasks: AppreciationTask[];
  reviews: PeerReview[];
  offerRequests: OfferLetterRequest[];
  remainingFluencySlots: number;
  teamPasscode: string;
  adminPasscode: string;
}

const DEFAULT_PERSISTED: PersistedState = {
  leaderboard: INITIAL_LEADERBOARD,
  citations: [],
  demeritLogs: [],
  warnings: [],
  tasks: INITIAL_TASKS,
  reviews: [],
  offerRequests: [],
  remainingFluencySlots: 2,
  teamPasscode: 'team2026',
  adminPasscode: 'admin2026',
};

function loadInitialPersisted(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      leaderboard: parsed.leaderboard ?? INITIAL_LEADERBOARD,
      citations: parsed.citations ?? [],
      demeritLogs: parsed.demeritLogs ?? [],
      warnings: parsed.warnings ?? [],
      tasks: parsed.tasks ?? INITIAL_TASKS,
      reviews: parsed.reviews ?? [],
      offerRequests: parsed.offerRequests ?? [],
      remainingFluencySlots:
        typeof parsed.remainingFluencySlots === 'number' ? parsed.remainingFluencySlots : 2,
      teamPasscode: parsed.teamPasscode || 'team2026',
      adminPasscode: parsed.adminPasscode || 'admin2026',
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

export default function App() {
  const [persisted, setPersisted] = useState<PersistedState>(loadInitialPersisted);
  const [activeStudioTab, setActiveStudioTab] = useState<StudioTabId>('booth');
  const [activeGovTab, setActiveGovTab] = useState<GovernanceTabId>('demerit');
  const [govDrawerOpen, setGovDrawerOpen] = useState(false);
  const [sessionRole, setSessionRole] = useState<'guest' | 'team' | 'admin'>('guest');
  const [sessionName, setSessionName] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundFX.setEnabled(next);
      return next;
    });
  }, []);

  // Global delegated hover & click sound effects across all buttons, links, arrows, and cards
  useEffect(() => {
    let lastTarget: EventTarget | null = null;

    const handleMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        'button, a, [role="tab"], label'
      ) as HTMLElement | null;
      if (!target || target === lastTarget) return;
      lastTarget = target;

      const hasArrow =
        target.querySelector('.arrow-glide, .arrow-glide-diag, svg') !== null ||
        target.classList.contains('group');
      if (hasArrow) {
        soundFX.playArrowHover();
      } else {
        soundFX.playHover();
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const related = e.relatedTarget as HTMLElement | null;
      if (!related || !related.closest('button, a, [role="tab"], label')) {
        lastTarget = null;
      }
    };

    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        'button, a, [role="tab"], input[type="radio"]'
      );
      if (target) {
        soundFX.playClick();
      }
    };

    document.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseout', handleMouseOut, { passive: true });
    document.addEventListener('click', handleClick, { passive: true });
    return () => {
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  const [modals, setModals] = useState<ModalState>({
    offerLetter: false,
    volInquiry: false,
    slotBooking: false,
    immersionPage: false,
    teamLogin: false,
    certificatePreview: null,
    galleryItem: null,
    policyModal: null,
  });

  // 30-Second Speaker Booth state (shared with Hero Diagnostic Preview)
  const [diagnostic, setDiagnostic] = useState<SpeechDiagnosticState>({
    isRecording: false,
    hasCompleted: false,
    timeLeft: 30,
    topic: 'Click "Start 30s Challenge" to generate challenge topic...',
    transcript: 'Listening for your speech... Start talking on your topic!',
    paceWpm: 142,
    fluencyScore: 92,
    relevanceLabel: 'High',
    fillerCount: 1,
    capturedSummary: 'Ready to evaluate your impromptu delivery.',
    waveform: BASELINE_WAVEFORM,
    usingMic: false,
  });

  const timerRef = useRef<number | null>(null);
  const waveTimerRef = useRef<number | null>(null);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const activeTopicRef = useRef<string>(IMPROMPTU_TOPICS[0]);
  const liveTranscriptRef = useRef<string>('');

  const stopAudioCapture = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (waveTimerRef.current !== null) {
      window.clearInterval(waveTimerRef.current);
      waveTimerRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      recognitionRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => stopAudioCapture();
  }, [stopAudioCapture]);

  const completeBoothSession = useCallback(
    (elapsedSeconds: number) => {
      stopAudioCapture();
      const spokenText = liveTranscriptRef.current.trim();
      const words = spokenText ? spokenText.split(/\s+/).filter(Boolean) : [];
      const fillerMatches = spokenText.match(/\b(um|uh|like|actually|basically|literally)\b/gi);
      const computedFiller = words.length > 5 ? (fillerMatches ? fillerMatches.length : 0) : 0;
      const effectiveDuration = Math.max(5, elapsedSeconds);
      const computedPace =
        words.length > 6 ? Math.min(185, Math.max(105, Math.round((words.length / effectiveDuration) * 60))) : 146;
      const computedFluency = Math.max(82, Math.min(99, 97 - computedFiller * 2));
      const chosenTopic = activeTopicRef.current;

      setDiagnostic((prev) => ({
        ...prev,
        isRecording: false,
        hasCompleted: true,
        timeLeft: 0,
        usingMic: false,
        paceWpm: computedPace,
        fluencyScore: computedFluency,
        relevanceLabel: computedFluency >= 94 ? 'Exceptional' : 'Strong',
        fillerCount: computedFiller,
        waveform: BASELINE_WAVEFORM,
        transcript:
          spokenText ||
          'Speech completed! Instant confidence diagnostic scorecard generated below.',
        capturedSummary: spokenText
          ? `"${chosenTopic}" — Captured ${words.length} words at ${computedPace} WPM with ${computedFiller} filler word(s).`
          : `"${chosenTopic}" — Delivered smoothly with structured vocal cadence and steady pacing.`,
      }));
      soundFX.playSuccess();
    },
    [stopAudioCapture]
  );

  const handleStartBooth = useCallback(async () => {
    stopAudioCapture();
    soundFX.playStart();
    const chosenTopic = IMPROMPTU_TOPICS[Math.floor(Math.random() * IMPROMPTU_TOPICS.length)];
    activeTopicRef.current = chosenTopic;
    liveTranscriptRef.current = '';

    let micActive = false;
    let analyser: AnalyserNode | null = null;
    let freqData: Uint8Array<ArrayBuffer> | null = null;

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;
        micActive = true;

        const AudioContextClass =
          window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioContextClass) {
          const ctx = new AudioContextClass();
          audioCtxRef.current = ctx;
          const source = ctx.createMediaStreamSource(stream);
          analyser = ctx.createAnalyser();
          analyser.fftSize = 32;
          source.connect(analyser);
          freqData = new Uint8Array(analyser.frequencyBinCount);
        }

        // Optional Web Speech Recognition when supported
        const SpeechRecognitionCtor =
          (window as unknown as { SpeechRecognition?: new () => unknown }).SpeechRecognition ||
          (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;
        if (SpeechRecognitionCtor) {
          const recognition = new SpeechRecognitionCtor() as {
            continuous: boolean;
            interimResults: boolean;
            lang: string;
            onresult: (event: { results: ArrayLike<{ 0: { transcript: string } }> }) => void;
            onerror: () => void;
            start: () => void;
            stop: () => void;
          };
          recognition.continuous = true;
          recognition.interimResults = true;
          recognition.lang = 'en-US';
          recognition.onresult = (event) => {
            let combined = '';
            for (let i = 0; i < event.results.length; i += 1) {
              combined += event.results[i][0].transcript + ' ';
            }
            liveTranscriptRef.current = combined.trim();
            setDiagnostic((prev) => ({
              ...prev,
              transcript: liveTranscriptRef.current || prev.transcript,
            }));
          };
          recognition.onerror = () => {};
          recognition.start();
          recognitionRef.current = recognition;
        }
      } catch {
        micActive = false;
      }
    }

    setDiagnostic({
      isRecording: true,
      hasCompleted: false,
      timeLeft: 30,
      topic: chosenTopic,
      transcript: micActive
        ? 'Microphone active — start speaking on your topic now...'
        : "Simulated capture active: 'I firmly believe that embracing early friction unlocks radical clarity and leadership resilience...'",
      paceWpm: 140,
      fluencyScore: 94,
      relevanceLabel: 'Tracking',
      fillerCount: 0,
      capturedSummary: 'Recording in progress. Diagnostics finalize at 0s.',
      waveform: BASELINE_WAVEFORM,
      usingMic: micActive,
    });

    const startedAt = Date.now();

    // Reactive waveform interval
    waveTimerRef.current = window.setInterval(() => {
      if (analyser && freqData) {
        analyser.getByteFrequencyData(freqData);
        const bars = Array.from({ length: 13 }, (_, idx) => {
          const v = freqData![idx % freqData!.length] || 0;
          return Math.max(20, Math.min(98, Math.round((v / 255) * 100) + 18));
        });
        setDiagnostic((prev) => ({ ...prev, waveform: bars }));
      } else {
        const bars = Array.from({ length: 13 }, () => Math.floor(24 + Math.random() * 70));
        setDiagnostic((prev) => ({ ...prev, waveform: bars }));
      }
    }, 160);

    // 1-second countdown
    timerRef.current = window.setInterval(() => {
      setDiagnostic((prev) => {
        if (prev.timeLeft <= 1) {
          const elapsed = Math.round((Date.now() - startedAt) / 1000);
          window.setTimeout(() => completeBoothSession(elapsed), 0);
          return { ...prev, timeLeft: 0 };
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);
  }, [completeBoothSession, stopAudioCapture]);

  const handleFinishBoothEarly = useCallback(() => {
    const elapsed = Math.max(5, 30 - diagnostic.timeLeft);
    completeBoothSession(elapsed);
  }, [completeBoothSession, diagnostic.timeLeft]);

  const handleResetBooth = useCallback(() => {
    stopAudioCapture();
    setDiagnostic({
      isRecording: false,
      hasCompleted: false,
      timeLeft: 30,
      topic: 'Click "Start 30s Challenge" to generate challenge topic...',
      transcript: 'Listening for your speech... Start talking on your topic!',
      paceWpm: 142,
      fluencyScore: 92,
      relevanceLabel: 'High',
      fillerCount: 1,
      capturedSummary: 'Ready to evaluate your impromptu delivery.',
      waveform: BASELINE_WAVEFORM,
      usingMic: false,
    });
  }, [stopAudioCapture]);

  const handleCycleTopic = useCallback(() => {
    const currentIndex = IMPROMPTU_TOPICS.indexOf(diagnostic.topic);
    const nextTopic = IMPROMPTU_TOPICS[(currentIndex + 1) % IMPROMPTU_TOPICS.length];
    activeTopicRef.current = nextTopic;
    setDiagnostic((prev) => ({ ...prev, topic: nextTopic }));
  }, [diagnostic.topic]);

  // Navigation helper
  const handleNavigateSection = useCallback((sectionId: string, govTab?: GovernanceTabId) => {
    if (sectionId === 'booth-section') {
      setActiveStudioTab('booth');
    } else if (sectionId === 'streak-section') {
      setActiveStudioTab('streak');
    } else if (sectionId === 'portfolio-section') {
      setActiveStudioTab('portfolio');
    } else if (sectionId === 'wizard-section') {
      setActiveStudioTab('wizard');
    }

    if (govTab) {
      setActiveGovTab(govTab);
      setGovDrawerOpen(true);
      return;
    }

    const targetId =
      sectionId === 'booth-section' ||
      sectionId === 'streak-section' ||
      sectionId === 'portfolio-section' ||
      sectionId === 'wizard-section'
        ? 'upskill-studio'
        : sectionId;

    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const closeAllModals = useCallback(() => {
    setModals({
      offerLetter: false,
      volInquiry: false,
      slotBooking: false,
      immersionPage: false,
      teamLogin: false,
      certificatePreview: null,
      galleryItem: null,
      policyModal: null,
    });
  }, []);

  // Governance & Portal handlers
  const handleClaimTask = (taskId: string) => {
    const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setPersisted((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === taskId ? { ...t, claimed: true, claimedAt: `Claimed ${nowLabel}` } : t
      ),
    }));
    soundFX.playSuccess();
  };

  const handleSubmitReview = (review: Omit<PeerReview, 'id' | 'submittedAt'>) => {
    const entry: PeerReview = {
      ...review,
      id: `rev-${Date.now()}`,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setPersisted((prev) => ({
      ...prev,
      reviews: [entry, ...prev.reviews],
    }));
  };

  const handleAddMember = (name: string, initialPoints: number) => {
    const newMember: LeaderboardMember = {
      id: `mem-${Date.now()}`,
      name,
      role: 'Committee Member',
      points: initialPoints,
      demerits: 0,
    };
    setPersisted((prev) => ({
      ...prev,
      leaderboard: [...prev.leaderboard, newMember],
    }));
  };

  const handleAwardPoints = (memberName: string, points: number, reason: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setPersisted((prev) => {
      const idx = prev.leaderboard.findIndex(
        (m) => m.name.toLowerCase() === memberName.toLowerCase()
      );
      const updatedBoard = [...prev.leaderboard];
      if (idx >= 0) {
        updatedBoard[idx] = { ...updatedBoard[idx], points: updatedBoard[idx].points + points };
      } else {
        updatedBoard.push({
          id: `mem-${Date.now()}`,
          name: memberName,
          role: 'Community Builder',
          points,
          demerits: 0,
        });
      }
      const citation: CitationLog = {
        id: `cit-${Date.now()}`,
        memberName,
        points,
        reason,
        timestamp,
      };
      return {
        ...prev,
        leaderboard: updatedBoard,
        citations: [citation, ...prev.citations],
      };
    });
  };

  const handleAssignDemerit = (memberName: string, points: number, reason: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setPersisted((prev) => ({
      ...prev,
      leaderboard: prev.leaderboard.map((m) =>
        m.name.toLowerCase() === memberName.toLowerCase()
          ? { ...m, demerits: m.demerits + points }
          : m
      ),
      demeritLogs: [
        {
          id: `dem-${Date.now()}`,
          memberName,
          points,
          reason,
          timestamp,
        },
        ...prev.demeritLogs,
      ],
    }));
  };

  const handleIssueWarning = (memberName: string, category: string, message: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setPersisted((prev) => ({
      ...prev,
      warnings: [
        {
          id: `warn-${Date.now()}`,
          memberName,
          category,
          message,
          timestamp,
        },
        ...prev.warnings,
      ],
    }));
  };

  const handleUpdatePasscodes = (teamPass: string, adminPass: string) => {
    setPersisted((prev) => ({
      ...prev,
      teamPasscode: teamPass || prev.teamPasscode,
      adminPasscode: adminPass || prev.adminPasscode,
    }));
  };

  const handleSaveToStorage = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleExportBackup = () => {
    return JSON.stringify(persisted, null, 2);
  };

  const handleSubmitOfferLetter = (email: string) => {
    const entry: OfferLetterRequest = {
      id: `offer-${Date.now()}`,
      email,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setPersisted((prev) => ({
      ...prev,
      offerRequests: [entry, ...prev.offerRequests],
    }));
  };

  const handleBookFluencySlot = (_name: string, _email: string, _daySlot: string) => {
    setPersisted((prev) => ({
      ...prev,
      remainingFluencySlots: Math.max(0, prev.remainingFluencySlots - 1),
    }));
  };

  const handleLogin = (passcode: string) => {
    if (passcode === persisted.adminPasscode) {
      setSessionRole('admin');
      setSessionName('Master Admin');
      setActiveGovTab('admin');
      setGovDrawerOpen(true);
      return { ok: true, roleName: 'Master Admin' };
    }
    if (passcode === persisted.teamPasscode) {
      setSessionRole('team');
      setSessionName('Core Committee');
      setActiveGovTab('tasks');
      setGovDrawerOpen(true);
      return { ok: true, roleName: 'Core Committee' };
    }
    return { ok: false };
  };

  const handleLogout = () => {
    setSessionRole('guest');
    setSessionName('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070a12] text-slate-200">
      <Navbar
        onNavigateSection={handleNavigateSection}
        onOpenTeamLogin={() => setModals((m) => ({ ...m, teamLogin: true }))}
        onOpenImmersion={() => setModals((m) => ({ ...m, immersionPage: true }))}
        sessionRole={sessionRole}
        sessionName={sessionName}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      <main className="w-full pt-16 flex-1">
        <HeroSection
          diagnostic={diagnostic}
          onScrollTo={handleNavigateSection}
          onStartBooth={handleStartBooth}
          onFinishBoothEarly={handleFinishBoothEarly}
          onCycleTopic={handleCycleTopic}
        />

        <PillarsSection
          onOpenImmersion={() => setModals((m) => ({ ...m, immersionPage: true }))}
        />

        <UpskillToolsSection
          activeTab={activeStudioTab}
          onTabChange={setActiveStudioTab}
          diagnostic={diagnostic}
          onStartBooth={handleStartBooth}
          onFinishBoothEarly={handleFinishBoothEarly}
          onResetBooth={handleResetBooth}
          onCycleTopic={handleCycleTopic}
          onInspectCertificate={(milestone) =>
            setModals((m) => ({ ...m, certificatePreview: milestone }))
          }
        />

        <GalleryAndAnnouncements
          remainingFluencySlots={persisted.remainingFluencySlots}
          onOpenSlotBooking={() => setModals((m) => ({ ...m, slotBooking: true }))}
          onSelectGalleryItem={(item) => setModals((m) => ({ ...m, galleryItem: item }))}
        />

        <CoCreationHubs />

        <CommitteeAndCareerVault
          onOpenOfferModal={() => setModals((m) => ({ ...m, offerLetter: true }))}
          onOpenVolunteerModal={() => setModals((m) => ({ ...m, volInquiry: true }))}
        />

        <GovernancePortal
          activeTab={activeGovTab}
          onTabChange={setActiveGovTab}
          drawerOpen={govDrawerOpen}
          onOpenDrawer={(tab) => {
            if (tab) setActiveGovTab(tab);
            setGovDrawerOpen(true);
          }}
          onCloseDrawer={() => setGovDrawerOpen(false)}
          leaderboard={persisted.leaderboard}
          citations={persisted.citations}
          demeritLogs={persisted.demeritLogs}
          warnings={persisted.warnings}
          tasks={persisted.tasks}
          reviews={persisted.reviews}
          offerRequests={persisted.offerRequests}
          onClaimTask={handleClaimTask}
          onSubmitReview={handleSubmitReview}
          onAddMember={handleAddMember}
          onAwardPoints={handleAwardPoints}
          onAssignDemerit={handleAssignDemerit}
          onIssueWarning={handleIssueWarning}
          onUpdatePasscodes={handleUpdatePasscodes}
          onSaveToStorage={handleSaveToStorage}
          onExportBackup={handleExportBackup}
        />
      </main>

      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenImmersion={() => setModals((m) => ({ ...m, immersionPage: true }))}
        onOpenPolicy={(policy) => setModals((m) => ({ ...m, policyModal: policy }))}
      />

      <Modals
        modals={modals}
        onCloseAll={closeAllModals}
        onSubmitOfferLetter={handleSubmitOfferLetter}
        onBookFluencySlot={handleBookFluencySlot}
        onLogin={handleLogin}
        onLogout={handleLogout}
        sessionRole={sessionRole}
        sessionName={sessionName}
      />

      <CornerChatbot />
    </div>
  );
}
