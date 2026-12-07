import React, { useState } from 'react';
import { Calendar, PlayCircle, ArrowRight, ArrowUpRight } from 'lucide-react';
import { GalleryCategory, GalleryItem } from '../types/interactup';
import { GALLERY_ITEMS, WHATSAPP_OFFICIAL_URL } from '../data/initialData';

interface GalleryAndAnnouncementsProps {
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
    <section className="ambient-section ambient-section--blue w-full bg-[#070a12] py-12 lg:py-14 border-b border-slate-800/80">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 flex flex-col gap-10">
        {/* Live Archive / Gallery */}
        <div id="gallery-section" className="flex flex-col gap-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold">
                Community archive
              </span>
              <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-white">
                PAST COMMUNITY SESSIONS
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
                        <span>Past · {item.date}</span>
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
                      <span>Past · {item.date}</span>
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-slate-900/60 border border-slate-800 px-5 py-4">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold">
              Current details
            </span>
            <p className="text-sm text-slate-300">
              Ask the community directly for current program dates and availability.
            </p>
          </div>
          <a
            href={WHATSAPP_OFFICIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group interactive-btn inline-flex items-center gap-1.5 self-start sm:self-auto rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-200 hover:text-white"
          >
            <span>Ask on WhatsApp</span>
            <ArrowRight className="w-3.5 h-3.5 arrow-glide text-sky-400" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
