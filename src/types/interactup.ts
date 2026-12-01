export type GovernanceTabId = 'demerit' | 'leaderboard' | 'tasks' | 'admin';

export type StudioTabId = 'booth' | 'streak' | 'portfolio' | 'wizard';

export type GalleryCategory =
  | 'All Archive'
  | 'Leader Talks'
  | 'Debates & Battles'
  | 'Reels & Clips'
  | 'Workshops & Meetups';

export interface LeaderboardMember {
  id: string;
  name: string;
  role: string;
  points: number;
  demerits: number;
}

export interface CitationLog {
  id: string;
  memberName: string;
  points: number;
  reason: string;
  timestamp: string;
}

export interface DemeritLog {
  id: string;
  memberName: string;
  points: number;
  reason: string;
  timestamp: string;
}

export interface WarningNotice {
  id: string;
  memberName: string;
  category: string;
  message: string;
  timestamp: string;
}

export interface AppreciationTask {
  id: string;
  title: string;
  points: number;
  claimed: boolean;
  claimedAt?: string;
}

export interface PeerReview {
  id: string;
  memberName: string;
  project: string;
  rating: number;
  feedback: string;
  submittedAt: string;
}

export interface OfferLetterRequest {
  id: string;
  email: string;
  submittedAt: string;
}

export interface GalleryItem {
  id: string;
  chapter: string;
  title: string;
  category: Exclude<GalleryCategory, 'All Archive'>;
  imageUrl?: string;
  imageAlt?: string;
  summary: string;
  date: string;
  attendees: string;
  accentColor: 'sky' | 'emerald' | 'slate';
}

export interface SpeechDiagnosticState {
  isRecording: boolean;
  hasCompleted: boolean;
  timeLeft: number;
  topic: string;
  transcript: string;
  paceWpm: number;
  fluencyScore: number;
  relevanceLabel: string;
  fillerCount: number;
  capturedSummary: string;
  waveform: number[];
  usingMic: boolean;
}

export interface StreakMilestone {
  id: string;
  title: string;
  winsRequired: number;
  rankLabel: string;
  certificateId: string;
}

export interface ModalState {
  offerLetter: boolean;
  volInquiry: boolean;
  slotBooking: boolean;
  immersionPage: boolean;
  teamLogin: boolean;
  certificatePreview: StreakMilestone | null;
  galleryItem: GalleryItem | null;
  policyModal: 'conduct' | 'privacy' | null;
}
