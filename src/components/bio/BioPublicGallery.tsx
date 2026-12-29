'use client';

import React, { useMemo, useState } from 'react';
import { Expand, Sparkles } from 'lucide-react';
import {
  BIO_ACCENT_STYLES,
  BioAccentTheme,
  BioPortfolioItem,
} from '@/types/studio-bio';

interface BioPublicGalleryProps {
  items: BioPortfolioItem[];
  accentTheme: BioAccentTheme;
  onOpenLightbox: (visibleItems: BioPortfolioItem[], idx: number) => void;
}

export default function BioPublicGallery({
  items,
  accentTheme,
  onOpenLightbox,
}: BioPublicGalleryProps) {
  const accent = BIO_ACCENT_STYLES[accentTheme] || BIO_ACCENT_STYLES.gold;
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [showAll, setShowAll] = useState(false);

  const categories = useMemo(() => {
    const uniq = Array.from(new Set(items.map((i) => i.category).filter(Boolean)));
    return uniq.length > 1 ? ['Semua', ...uniq] : [];
  }, [items]);

  const filtered = useMemo(() => {
    if (activeCategory === 'Semua') return items;
    return items.filter((i) => i.category === activeCategory);
  }, [items, activeCategory]);

  const visibleItems = showAll ? filtered : filtered.slice(0, 10);

  if (items.length === 0) return null;

  return (
    <section
      id="karya"
      className="w-full max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-24 scroll-mt-20"
    >
      <div className="flex flex-col items-center text-center gap-3 mb-10 md:mb-14">
        <span
          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.28em]"
          style={{ color: accent.text }}
        >
          <Sparkles className="w-3 h-3" />
          PORTOFOLIO TERPILIH
        </span>
        <h2 className="font-fraunces font-semibold text-3xl sm:text-5xl text-white tracking-tight">
          Karya Pilihan
        </h2>
        <div
          className="w-12 h-px mt-1"
          style={{ background: accent.primary }}
        />

        {categories.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setShowAll(false);
                  }}
                  className={`min-h-[38px] px-4 py-1.5 rounded-full font-jakarta text-xs font-semibold border transition-all ${
                    active
                      ? `${accent.solidBtn} border-transparent`
                      : 'bg-white/[0.04] hover:bg-white/[0.1] text-slate-300 border-white/15'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Staggered Editorial Grid (Inspired by Embun rhythm, upgraded to Obsidian Pro) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-x-16 md:gap-y-20 items-start">
        {visibleItems.map((item, idx) => {
          const isHeroSpan =
            Boolean(item.featured) || item.aspectRatio === 'landscape' || idx === 0;
          const isRightStagger = !isHeroSpan && idx % 2 === 0;

          return (
            <figure
              key={item.id}
              className={`group flex flex-col gap-3 ${
                isHeroSpan
                  ? 'md:col-span-2 w-full'
                  : isRightStagger
                    ? 'w-[88%] ml-auto md:w-full md:mt-20'
                    : 'w-[88%] mr-auto md:w-full'
              }`}
            >
              <button
                type="button"
                onClick={() => onOpenLightbox(visibleItems, idx)}
                aria-label={`Buka karya ${item.title}`}
                className={`relative w-full overflow-hidden bg-[#0B101A] border border-white/10 transition-all duration-500 cursor-zoom-in text-left ${
                  isHeroSpan
                    ? 'aspect-[4/5] sm:aspect-[16/10] md:max-h-[78vh]'
                    : 'aspect-[4/5]'
                } group-hover:border-white/30 group-hover:shadow-[0_24px_70px_rgba(0,0,0,0.75)]`}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading={idx < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070B]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/20 text-[11px] font-jakarta font-semibold text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <Expand className="w-3 h-3" />
                  <span>Perbesar</span>
                </span>
              </button>

              <figcaption className="flex items-center justify-between gap-3 px-0.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="font-mono text-[11px] font-bold tabular-nums shrink-0"
                    style={{ color: accent.text }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="w-6 h-px bg-white/20 shrink-0" />
                  <span className="font-jakarta text-xs sm:text-sm text-slate-200 truncate">
                    {item.title}
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400 shrink-0">
                  {item.category}
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {filtered.length > 10 && (
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="min-h-[44px] px-7 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/20 font-jakarta font-semibold text-xs uppercase tracking-[0.16em] text-white transition-all"
          >
            {showAll
              ? 'Tampilkan Ringkas'
              : `Lihat Semua Karya (${filtered.length})`}
          </button>
        </div>
      )}
    </section>
  );
}
