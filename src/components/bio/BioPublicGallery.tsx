'use client';

import React, { useMemo, useState } from 'react';
import { Expand, Layers } from 'lucide-react';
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
      className="w-full max-w-7xl mx-auto px-4 md:px-10 py-14 md:py-20 scroll-mt-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
        <div className="flex flex-col gap-2">
          <span
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.26em]"
            style={{ color: accent.text }}
          >
            <Layers className="w-3.5 h-3.5" />
            01 // ARSIP PORTOFOLIO
          </span>
          <h2 className="font-jakarta font-extrabold text-2xl sm:text-4xl text-white uppercase tracking-[0.04em]">
            Galeri Karya Terpilih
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
                  className={`min-h-[38px] px-4 font-jakarta text-[11px] font-bold uppercase tracking-[0.14em] border transition-all ${
                    active
                      ? `${accent.solidBtn} border-transparent`
                      : 'glass-panel text-slate-300 border-white/15 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Signature Bukafoto Sharp Architectural Contact-Sheet Grid */}
      <div
        className={`grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5 ${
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
            className="group photo-card-surface flex flex-col text-left overflow-hidden cursor-zoom-in transition-all duration-300 hover:-translate-y-1"
          >
            <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#060A13]">
              <img
                src={item.imageUrl}
                alt={item.title}
                loading="eager"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04070F]/85 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

              {/* Sharp Frame Counter Badge */}
              <span
                className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-black/75 border border-white/15 font-mono text-[9px] font-bold tracking-[0.16em]"
                style={{ color: accent.text }}
              >
                FRM_{String(idx + 1).padStart(2, '0')}
              </span>

              <span className="absolute top-2.5 right-2.5 w-7 h-7 bg-black/70 border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-3.5 h-3.5" />
              </span>

              {/* Bottom Overlay Title */}
              <div className="absolute inset-x-0 bottom-0 p-3 flex flex-col gap-0.5">
                <span
                  className="font-mono text-[9px] uppercase tracking-[0.18em]"
                  style={{ color: accent.text }}
                >
                  {item.category}
                </span>
                <span className="font-jakarta font-bold text-xs sm:text-sm text-white truncate">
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
            className="btn-futuristic min-h-[44px] px-7 glass-panel border text-white font-jakarta font-bold text-xs uppercase tracking-[0.16em] hover:bg-white/10"
            style={{ borderColor: accent.border }}
          >
            {showAll ? 'Tampilkan Ringkas' : `Lihat Semua Karya (${filtered.length})`}
          </button>
        </div>
      )}
    </section>
  );
}
