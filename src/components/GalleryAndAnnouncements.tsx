import React, { useState } from 'react';
import { Award, Calendar, Users, PlayCircle, ArrowRight, ArrowUpRight } from 'lucide-react';
import { GalleryCategory, GalleryItem } from '../types/interactup';
import { GALLERY_ITEMS, WHATSAPP_OFFICIAL_URL } from '../data/initialData';

interface GalleryAndAnnouncementsProps {
  remainingFluencySlots: number;
  onOpenSlotBooking: () => void;
  onSelectGalleryItem: (item: GalleryItem) => void;
}

const CATEGORIES: GalleryCategory[] = [
  'All Archive',
  'Leader Talks',
  'Debates & Battles',
  'Reels & Clips',
  'Workshops & Meetups',
];

export const GalleryAndAnnouncements: React.FC<GalleryAndAnnouncementsProps> = ({
  remainingFluencySlots,
  onOpenSlotBooking,
  onSelectGalleryItem,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All Archive');

  const filteredItems =
    selectedCategory === 'All Archive'
      ? GALLERY_ITEMS.slice(0, 3)
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const chapterAccentClass = (accent: GalleryItem['accentColor']) => {
    if (accent === 'sky') return 'text-sky-400';
    if (accent === 'emerald') return 'text-emerald-400';
    return 'text-slate-300';
  };

  return (
    <section className="w-full bg-[#070a12] py-12 lg:py-14 border-b border-slate-800/80">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 flex flex-col gap-10">
        {/* Live Archive / Gallery */}
        <div id="gallery-section" className="flex flex-col gap-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold">
                Community Live Archive
              </span>
              <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-white">
                LIVE EXPERIENCE GALLERY
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Gallery categories">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`interactive-btn rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-slate-800 border border-slate-700 text-white'
                        : 'bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectGalleryItem(item)}
                className="group interactive-card text-left relative overflow-hidden rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {item.imageUrl ? (
                  <>
                    <div className="h-56 w-full bg-slate-950 overflow-hidden">
                      <img
                        src={item.imageUrl}
                        alt={item.imageAlt || item.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/45 to-transparent p-4 flex flex-col justify-end">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-wider ${chapterAccentClass(
                            item.accentColor
                          )}`}
                        >
                          {item.chapter}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-sky-400 arrow-glide-diag opacity-75 group-hover:opacity-100" aria-hidden="true" />
                      </div>
                      <h4 className="text-sm font-semibold text-white mt-0.5">{item.title}</h4>
                      <div className="flex items-center gap-2 text-[11px] text-slate-300 mt-1">
                        <span>{item.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.attendees}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="h-56 w-full p-5 flex flex-col justify-between bg-slate-950/80">
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-wider ${chapterAccentClass(
                          item.accentColor
                        )}`}
                      >
                        {item.chapter}
                      </span>
                      <PlayCircle className="w-4 h-4 text-slate-400 group-hover:text-sky-400 group-hover:scale-110 transition-all" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-white flex items-center gap-1.5">
                        <span>{item.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-sky-400 arrow-glide opacity-0 group-hover:opacity-100 transition-opacity shrink-0" aria-hidden="true" />
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                        {item.summary}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-2 border-t border-slate-800/80">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{item.date}</span>
                      <span aria-hidden="true">·</span>
                      <Users className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{item.attendees}</span>
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Live Bulletins */}
        <div id="announcements-section" className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold uppercase tracking-tight text-white">
              LIVE BULLETINS &amp; SLOTS
            </h2>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              May 2026
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Card 1 */}
            <div className="interactive-card flex flex-col justify-between rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 p-5">
              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] text-sky-400 font-semibold uppercase tracking-wider">
                  {remainingFluencySlots} Slots Left · Mon / Wed
                </span>
                <h3 className="text-sm font-semibold text-slate-100">
                  Mrs. Shukla&apos;s Fluency Chapters
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  4-person capped coaching cohorts for impromptu speaking &amp; cadence diagnostics.
                </p>
              </div>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={onOpenSlotBooking}
                  disabled={remainingFluencySlots === 0}
                  className="group interactive-btn inline-flex items-center gap-1.5 rounded-md bg-slate-800 hover:bg-slate-700 disabled:opacity-50 border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-200 hover:text-white"
                >
                  <span>{remainingFluencySlots === 0 ? 'Waitlist Full' : 'Book Slot'}</span>
                  <ArrowRight className="w-3.5 h-3.5 arrow-glide text-sky-400" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="interactive-card flex flex-col justify-between rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 p-5">
              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
                  Offline Mixer · Weekend
                </span>
                <h3 className="text-sm font-semibold text-slate-100">
                  Bangalore Chapter Meetup
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Zero-ego referrals, live CV clinics &amp; peer support for CA, MBA, and tech builders.
                </p>
              </div>
              <div className="mt-4">
                <a
                  href={WHATSAPP_OFFICIAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group interactive-btn inline-flex items-center gap-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-200 hover:text-white"
                >
                  <span>Request Invite</span>
                  <ArrowRight className="w-3.5 h-3.5 arrow-glide text-sky-400" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Card 3 */}
            <div className="interactive-card flex flex-col justify-between rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 p-5">
              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] text-emerald-400 font-semibold uppercase tracking-wider">
                  Community Milestone
                </span>
                <h3 className="text-sm font-semibold text-slate-100">
                  5,000+ Confident Builders
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  400+ case outlines solved and 300+ students mentored past stage anxiety.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Verified Milestone</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
