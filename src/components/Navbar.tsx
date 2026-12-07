import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, User, ShieldCheck, Volume2, VolumeX, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GovernanceTabId } from '../types/interactup';
import { WHATSAPP_OFFICIAL_URL } from '../data/initialData';

interface NavbarProps {
  onNavigateSection: (sectionId: string, govTab?: GovernanceTabId) => void;
  onOpenTeamLogin: () => void;
  onOpenImmersion: () => void;
  sessionRole: 'guest' | 'team' | 'admin';
  sessionName: string;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

interface NavGroup {
  id: string;
  label: string;
  items: {
    label: string;
    meta: string;
    metaTone?: 'sky' | 'emerald' | 'rose' | 'slate';
    action: () => void;
  }[];
}

export const Navbar: React.FC<NavbarProps> = ({
  onNavigateSection,
  onOpenTeamLogin,
  onOpenImmersion,
  sessionRole,
  sessionName,
  soundEnabled,
  onToggleSound,
}) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const navGroups: NavGroup[] = [
    {
      id: 'explore',
      label: 'Find your path',
      items: [
        { label: 'For students', meta: 'Circles', metaTone: 'sky', action: () => onNavigateSection('wizard-section') },
        { label: 'For campus & partners', meta: 'Immersion', action: () => onOpenImmersion() },
        { label: 'For builders', meta: 'Launchpad', metaTone: 'emerald', action: () => onNavigateSection('launchpad-section') },
        { label: 'About Us', meta: '01', action: () => onNavigateSection('hero-section') },
        { label: 'Pillars', meta: '02', action: () => onNavigateSection('pillars-section') },
        { label: 'Core Committee', meta: '03', action: () => onNavigateSection('committee-section') },
        { label: 'Event Gallery', meta: '04', action: () => onNavigateSection('gallery-section') },
        { label: 'Impact & Brand', meta: '05', action: () => onNavigateSection('portfolio-section') },
      ],
    },
    {
      id: 'upskill',
      label: 'Upskill & Tools',
      items: [
        { label: '30s Speaker Booth', meta: 'Mic Ready', metaTone: 'sky', action: () => onNavigateSection('booth-section') },
        { label: 'Streak Arena', meta: 'Practice', metaTone: 'emerald', action: () => onNavigateSection('streak-section') },
        { label: 'LinkedIn Portfolio Builder', meta: 'Builder', action: () => onNavigateSection('portfolio-section') },
        { label: 'Mind Nutrients', meta: 'Curated', action: () => onNavigateSection('mind-nutrients-section') },
      ],
    },
    {
      id: 'programs',
      label: 'Programs & Chapters',
      items: [
        { label: 'University Immersion', meta: 'Campus', action: () => onOpenImmersion() },
        { label: 'Startup Launchpad', meta: 'Projects', metaTone: 'sky', action: () => onNavigateSection('launchpad-section') },
        { label: 'Community Archive', meta: 'Past sessions', action: () => onNavigateSection('gallery-section') },
      ],
    },
    {
      id: 'governance',
      label: 'Community',
      items: [
        { label: 'Community Standards', meta: 'Guidelines', action: () => onNavigateSection('governance-section', 'demerit') },
        { label: 'Team Leaderboard', meta: 'Team', metaTone: 'sky', action: () => onNavigateSection('governance-section', 'leaderboard') },
        { label: 'Career Vault', meta: 'Honors', action: () => onNavigateSection('committee-section') },
        { label: 'Admin Console', meta: 'Team tools', action: () => onNavigateSection('governance-section', 'admin') },
      ],
    },
  ];

  const metaColorClass = (tone?: 'sky' | 'emerald' | 'rose' | 'slate') => {
    switch (tone) {
      case 'sky':
        return 'text-sky-400 font-medium';
      case 'emerald':
        return 'text-emerald-400 font-medium';
      case 'rose':
        return 'text-rose-400 font-medium';
      default:
        return 'text-slate-500';
    }
  };

  return (
    <header
      ref={navRef}
      className="site-header-atmosphere fixed top-0 left-0 right-0 z-50 bg-[#090d16]/90 backdrop-blur-md border-b border-slate-800/80"
    >
      <div className="site-header-content h-16 w-full min-w-0 max-w-screen mx-auto px-4 sm:px-8 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#hero-section"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('hero-section');
          }}
          className="flex items-center gap-2.5 group whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
        >
          <div className="w-9 h-9 rounded-lg bg-slate-800/80 border border-slate-700/80 flex items-center justify-center text-sky-400 group-hover:border-sky-500/50 group-hover:text-sky-300 group-hover:scale-105 transition-all duration-200">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="3" />
              <circle cx="19" cy="5" r="2" />
              <circle cx="5" cy="19" r="2" />
              <circle cx="5" cy="5" r="2" />
              <circle cx="19" cy="19" r="2" />
              <path d="M14.2 9.8 17.5 6.5M9.8 14.2 6.5 17.5M9.8 9.8 6.5 6.5M14.2 14.2l3.3 3.3" />
            </svg>
          </div>
          <span className="font-display text-sm font-bold tracking-wider text-slate-100 group-hover:text-white transition-colors">
            INTERACTUP
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Menus */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium" aria-label="Primary Navigation">
          {navGroups.map((group) => {
            const isOpen = openDropdown === group.id;
            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenDropdown(isOpen ? null : group.id)}
                  className="group px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-md transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-sky-400' : 'group-hover:translate-y-0.5'
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute top-full left-0 pt-1.5 w-64 z-50"
                    >
                      <div className="p-1.5 rounded-lg bg-[#0e1626] border border-slate-800 shadow-xl flex flex-col gap-0.5">
                        {group.items.map((item) => (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() => {
                              item.action();
                              setOpenDropdown(null);
                            }}
                            className="group w-full text-left px-3 py-2 rounded-md text-slate-300 hover:text-white hover:bg-slate-800 transition-colors text-xs flex items-center justify-between gap-2"
                          >
                            <span className="truncate flex items-center gap-1.5">
                              <span>{item.label}</span>
                              <ArrowRight
                                className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-sky-400 transition-all duration-150"
                                aria-hidden="true"
                              />
                            </span>
                            <span className={`text-[11px] shrink-0 ${metaColorClass(item.metaTone)}`}>
                              {item.meta}
                            </span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Actions */}
        <div className="ml-auto flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            title={soundEnabled ? 'Sound FX On' : 'Sound FX Muted'}
            className="p-2 rounded-md bg-slate-800/70 hover:bg-slate-800 border border-slate-700/70 text-slate-300 hover:text-sky-400 transition-colors interactive-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-sky-400" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-500" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenTeamLogin}
            className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white px-2.5 py-2 rounded-md hover:bg-slate-800/60 transition-colors whitespace-nowrap shrink-0 interactive-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {sessionRole !== 'guest' ? (
              <>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                <span className="text-emerald-300">{sessionName}</span>
              </>
            ) : (
              <>
                <User className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                <span>Team Login</span>
              </>
            )}
          </button>

          <a
            href={WHATSAPP_OFFICIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden md:inline-flex px-3.5 py-2 rounded-md bg-slate-100 hover:bg-white text-slate-950 font-semibold text-xs tracking-tight transition-colors items-center gap-1.5 whitespace-nowrap shrink-0 interactive-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <span>Join community</span>
            <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-md bg-slate-800/80 border border-slate-700 text-slate-200 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#0b111e] border-t border-slate-800 px-4 py-4 max-h-[75vh] overflow-y-auto"
          >
            <div className="flex flex-col gap-4">
              {navGroups.map((group) => (
                <div key={group.id} className="flex flex-col gap-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-400 px-2">
                    {group.label}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {group.items.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => {
                          item.action();
                          setMobileOpen(false);
                        }}
                        className="group text-left px-2.5 py-2.5 rounded-md text-xs text-slate-300 hover:text-white hover:bg-slate-800/70 flex items-center justify-between"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <span>{item.label}</span>
                          <ArrowRight className="w-3 h-3 arrow-glide opacity-60" aria-hidden="true" />
                        </span>
                        <span className={`text-[11px] ${metaColorClass(item.metaTone)}`}>{item.meta}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenTeamLogin();
                  }}
                  className="px-3 py-2 rounded-md bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200"
                >
                  {sessionRole !== 'guest' ? `Signed in: ${sessionName}` : 'Team Login'}
                </button>
                <a
                  href={WHATSAPP_OFFICIAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 px-3.5 py-2 rounded-md bg-sky-500 text-slate-950 font-semibold text-xs"
                >
                  <span>Join community</span>
                  <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
