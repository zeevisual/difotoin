'use client';

import React, { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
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
  const accent = BIO_ACCENT_STYLES[accentTheme] || BIO_ACCENT_STYLES.cyan;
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

  const visibleItems = showAll ? filtered : filtered.slice(0, 12);

  if (items.length === 0) return null;

  return (
    <section
      id="karya"
      className="w-full max-w-7xl mx-auto px-6 md:px-10 py-16 scroll-mt-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs tabular-nums" style={{ color: accent.text }}>
            01 · Arsip portofolio
          </span>
          <h2 className="font-jakarta font-semibold text-2xl sm:text-3xl text-white tracking-[-0.02em]">
            Galeri karya terpilih
          </h2>
        </div>

        {categories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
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
                  className={`h-9 px-4 rounded-lg font-jakarta text-xs font-medium border transition-colors ${
                    active
                      ? `${accent.solidBtn} border-transparent`
                      : 'glass-panel text-slate-300 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div
        className={`grid grid-cols-2 md:grid-cols-3 gap-4 ${
          visibleItems.length === 6 || visibleItems.length === 3
            ? 'lg:grid-cols-3'
            : 'lg:grid-cols-4'
        }`}
      >
        {visibleItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpenLightbox(visibleItems, idx)}
            aria-label={`Buka karya ${item.title}`}
            className="group photo-card-surface rounded-lg flex flex-col text-left overflow-hidden cursor-zoom-in"
          >
            <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#060A13]">
              <img
                src={item.imageUrl}
                alt={item.title}
                loading="eager"
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04070F]/85 via-transparent to-transparent" />

              <span className="absolute top-3 left-3 px-2 py-0.5 rounded-[4px] bg-black/65 border border-white/10 font-mono text-[11px] text-slate-200 tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>

              <span className="absolute top-3 right-3 w-7 h-7 rounded-[4px] bg-black/65 border border-white/15 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Expand className="w-3.5 h-3.5" strokeWidth={1.5} />
              </span>

              <div className="absolute inset-x-0 bottom-0 p-3 flex flex-col gap-0.5">
                <span className="font-mono text-[11px]" style={{ color: accent.text }}>
                  {item.category}
                </span>
                <span className="font-jakarta font-medium text-sm text-white truncate">
                  {item.title}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {filtered.length > 12 && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="btn-futuristic h-11 px-6 rounded-lg glass-panel text-slate-100 hover:text-white font-jakarta font-medium text-sm"
          >
            {showAll ? 'Tampilkan ringkas' : `Lihat semua karya (${filtered.length})`}
          </button>
        </div>
      )}
    </section>
  );
}
