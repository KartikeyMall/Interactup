import {
  AppreciationTask,
  GalleryItem,
  LeaderboardMember,
  StreakMilestone,
} from '../types/interactup';

export const WHATSAPP_OFFICIAL_URL = 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0';
export const WHATSAPP_SHARE_URL = 'https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU?mode=ac_t';
export const WHATSAPP_VOLUNTEER_URL =
  'https://wa.me/918383848516?text=I%20want%20to%20volunteer%20for%20the%20NGO,%20please%20let%20me%20know%20if%20there%20is%20any%20space%20and%20also%20let%20me%20know%20Round%201%20of%20selection%20process.';
export const PITCH_DECK_FORM_URL = 'https://forms.gle/HYiU5XBBmQqhFTzx6';
export const MIND_NUTRIENTS_FORM_URL = 'https://forms.gle/HPDf9FKAobU9k91t7';

export const IMPROMPTU_TOPICS = [
  'Why failure in college is the highest ROI asset',
  'Should Gen-Z prioritize speed over pedigree in tech careers?',
  'How public speaking fear is actually misplaced adrenaline',
  'Is campus networking overrated without shipping real projects?',
  'The impact of midnight hackathons on founder resilience',
];

export const ACCOMPLISHMENT_OPTIONS = [
  'Completed weekly Fluency Debate Session',
  'Unlocked verified Streak Rewards Certificate',
  'Solved a corporate case study casing challenge',
  'Shared a wellness milestone in Connect Circle',
  'Pitched a co-created startup idea at Hub',
];

export const STREAK_MILESTONES: StreakMilestone[] = [
  {
    id: 'milestone-1',
    title: 'Bronze Fluency',
    winsRequired: 3,
    rankLabel: 'Novice',
    certificateId: 'IU-BRZ-2026-8419',
  },
  {
    id: 'milestone-2',
    title: 'Silver Casing',
    winsRequired: 7,
    rankLabel: 'Adept',
    certificateId: 'IU-SLV-2026-5920',
  },
  {
    id: 'milestone-3',
    title: 'Gold Orator',
    winsRequired: 12,
    rankLabel: 'Master',
    certificateId: 'IU-GLD-2026-3104',
  },
  {
    id: 'milestone-4',
    title: 'Sovereign Fellow',
    winsRequired: 20,
    rankLabel: 'Guild',
    certificateId: 'IU-SVR-2026-0092',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    chapter: 'New Delhi Chapter',
    title: 'Impromptu Orator Finals 2026',
    category: 'Leader Talks',
    imageUrl: '/src/assets/images/gallery_delhi_masterclass_1796126050007.jpg',
    imageAlt:
      'Vibrant student tech masterclass in New Delhi with passionate speaker gesturing on stage surrounded by modern ambient lighting and engaged university participants listening attentively.',
    summary:
      'Live keynote and impromptu rebuttal session in New Delhi focusing on eliminating stage jitters through structured 30-second framing.',
    date: 'April 2026',
    attendees: '140+ Student Builders',
    accentColor: 'sky',
  },
  {
    id: 'gal-2',
    chapter: 'Mock Press Arena',
    title: 'Venture Pitching & Casing Showcase',
    category: 'Debates & Battles',
    imageUrl: '/src/assets/images/gallery_debate_battle_1796126050774.jpg',
    imageAlt:
      'High energy university debate battle in an auditorium with students actively taking notes and speaking at podium under cool cyan stage lighting.',
    summary:
      'Cross-campus parliamentary and corporate casing face-off featuring rapid-fire Q&A from MBA, CA, and engineering moderators.',
    date: 'May 2026',
    attendees: '95 Participants',
    accentColor: 'slate',
  },
  {
    id: 'gal-3',
    chapter: 'Bangalore Chapter',
    title: 'Connect Circle & Authentic Peer Mixer',
    category: 'Workshops & Meetups',
    imageUrl: '/src/assets/images/gallery_bangalore_mixer_1796126051416.jpg',
    imageAlt:
      'Close-knit student group smiling during a casual offline cafe wellness mixer in Bangalore with laptops and notebooks open on rustic table.',
    summary:
      'Zero-ego cafe circle in Koramangala bringing together CA aspirants, indie engineers, and founders for CV clinics and authentic support.',
    date: 'May 2026',
    attendees: '48 Chapter Peers',
    accentColor: 'emerald',
  },
  {
    id: 'gal-4',
    chapter: 'Fluency Studio',
    title: '60-Second Vocal Cadence Breakdown',
    category: 'Reels & Clips',
    summary:
      'Recorded micro-drills showing how pausing for 1.5 seconds replaces filler words ("um", "like") during high-pressure case interviews.',
    date: 'May 2026',
    attendees: '1,200+ Community Replays',
    accentColor: 'sky',
  },
  {
    id: 'gal-5',
    chapter: 'Mind Nutrients Cell',
    title: 'Unit Economics & Valuation Sprint',
    category: 'Workshops & Meetups',
    summary:
      'Ten-minute peer-led teardown of SaaS CAC payback and marketplace take-rates with live Excel template walkthroughs.',
    date: 'April 2026',
    attendees: '64 Cohort Members',
    accentColor: 'emerald',
  },
  {
    id: 'gal-6',
    chapter: 'National Debate League',
    title: 'Speed vs Pedigree: Finals Highlight Reel',
    category: 'Debates & Battles',
    summary:
      'Best 3-minute rebuttal clips from Quarterfinalists arguing real-world startup hiring vs legacy degree credentials.',
    date: 'March 2026',
    attendees: '310 Live Viewers',
    accentColor: 'sky',
  },
];

export const INITIAL_LEADERBOARD: LeaderboardMember[] = [
  {
    id: 'mem-1',
    name: 'Aarav Sharma',
    role: 'SRCC Chapter Lead',
    points: 380,
    demerits: 0,
  },
  {
    id: 'mem-2',
    name: 'Priya Sundaram',
    role: 'Fluency Coach',
    points: 345,
    demerits: 0,
  },
  {
    id: 'mem-3',
    name: 'Devansh Patel',
    role: 'Bangalore Circle Lead',
    points: 310,
    demerits: 2,
  },
];

export const INITIAL_TASKS: AppreciationTask[] = [
  {
    id: 'task-1',
    title: 'Lead 1 Impromptu Session',
    points: 25,
    claimed: false,
  },
  {
    id: 'task-2',
    title: 'Organize Weekly Casing Outline',
    points: 30,
    claimed: false,
  },
  {
    id: 'task-3',
    title: 'Coordinate Weekend Wellness Circle',
    points: 20,
    claimed: false,
  },
];

export const ACTIVE_MATCH_PEERS = [
  {
    initials: 'AR',
    name: 'Aarav R.',
    subtitle: "SRCC '26 · Debater",
    focus: 'Impromptu Speaking & Fluency',
  },
  {
    initials: 'TS',
    name: 'Tanvi S.',
    subtitle: 'BITS Pilani · Founder',
    focus: 'Pitching Startups & Raising Capital',
  },
  {
    initials: 'MK',
    name: 'Mohit K.',
    subtitle: 'IIM-A Cohort · Casing',
    focus: 'Corporate Casing, Excel & Valuation Modelling',
  },
];

export const IMMERSION_SCHEDULE = [
  {
    day: 'Day 01 · Morning',
    title: 'Institutional Pedagogy & Executive Framing',
    detail:
      'Opening colloquium on structured articulation, zero-ego feedback protocols, and live diagnostic baseline recording.',
  },
  {
    day: 'Day 01 · Afternoon',
    title: 'Connaught Place & NCR Market Sprints',
    detail:
      'Teams of 4 conduct live field discovery, unit-economics synthesis, and rapid 120-second street-to-boardroom pitches.',
  },
  {
    day: 'Day 02 · Morning',
    title: 'Mind Games & High-Stakes Mock Press',
    detail:
      'Timed parliamentary rebuttals, crisis communication drills, and rapid case-cracking without slide decks.',
  },
  {
    day: 'Day 02 · Evening',
    title: 'Cultural Immersion & Connect Circle Mixer',
    detail:
      'Peer storytelling circle, verified fellowship certifications, and lifelong cohort pairing across Delhi NCR campuses.',
  },
];
