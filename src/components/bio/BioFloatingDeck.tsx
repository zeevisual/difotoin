'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import {
  BIO_ACCENT_STYLES,
  BioAccentTheme,
  BioPortfolioItem,
} from '@/types/studio-bio';

interface BioFloatingDeckProps {
  items: BioPortfolioItem[];
  accentTheme: BioAccentTheme;
  onOpenLightbox: (items: BioPortfolioItem[], idx: number) => void;
}

export default function BioFloatingDeck({
  items,
  accentTheme,
  onOpenLightbox,
}: BioFloatingDeckProps) {
  const accent = BIO_ACCENT_STYLES[accentTheme] || BIO_ACCENT_STYLES.cyan;
  const deckItems = items.slice(0, 6);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = deckItems.length;

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  if (total === 0) return null;

  function getRelativeSlot(idx: number): number {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  }

  return (
    <div
      className="relative w-full max-w-[440px] mx-auto lg:mx-0 flex flex-col items-center select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative z-20 mb-4 font-mono text-xs text-slate-400 tabular-nums">
        Portofolio 3D · {String(activeIndex + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
      </div>

      <div className="relative w-full h-[350px] sm:h-[400px] flex items-center justify-center [perspective:1200px]">
        {deckItems.map((photo, idx) => {
          const slot = getRelativeSlot(idx);
          const isCenter = slot === 0;
          const isLeft = slot === -1;
          const isRight = slot === 1;

          const transformStyle = isCenter
            ? 'translate3d(0px, -6px, 50px) rotateY(0deg) rotateZ(0deg) scale(1)'
            : isLeft
              ? 'translate3d(-122px, 16px, -40px) rotateY(16deg) rotateZ(-6deg) scale(0.84)'
              : isRight
                ? 'translate3d(122px, 16px, -40px) rotateY(-16deg) rotateZ(6deg) scale(0.84)'
                : 'translate3d(0px, 32px, -110px) scale(0.72)';

          const zIndex = isCenter ? 30 : isLeft || isRight ? 20 : 10;
          const opacity = isCenter ? 1 : isLeft || isRight ? 0.82 : 0.22;
          const floatClass = isCenter ? 'hero-album-float-a' : '';

          return (
            <button
              key={photo.id}
              type="button"
              onClick={() =>
                isCenter ? onOpenLightbox(deckItems, idx) : setActiveIndex(idx)
              }
              aria-label={`Lihat karya ${photo.title}`}
              style={{
                transform: transformStyle,
                zIndex,
                opacity,
                transition:
                  'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 400ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="absolute w-[205px] sm:w-[235px] aspect-[3/4] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <div
                className={`relative w-full h-full overflow-hidden rounded-[6px] bg-[#060A13] border ${floatClass} ${
                  isCenter
                    ? 'shadow-[0_24px_48px_rgba(0,0,0,0.65)]'
                    : 'shadow-[0_16px_32px_rgba(0,0,0,0.55)]'
                }`}
                style={{
                  borderColor: isCenter ? accent.primary : 'rgba(255,255,255,0.16)',
                }}
              >
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  loading="eager"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04070E]/90 via-transparent to-[#04070E]/15" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-[4px] font-mono text-[11px] font-medium tabular-nums ${
                      isCenter
                        ? accent.solidBtn
                        : 'bg-black/65 text-slate-200 border border-white/10'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {isCenter && (
                    <span className="w-7 h-7 rounded-[4px] bg-black/65 border border-white/15 text-white flex items-center justify-center">
                      <Expand className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </span>
                  )}
                </div>

                <div className="absolute inset-x-0 bottom-0 p-3">
                  <span
                    className="block font-mono text-[11px] truncate"
                    style={{ color: accent.text }}
                  >
                    {photo.category}
                  </span>
                  <span className="block font-jakarta font-medium text-xs text-white truncate mt-0.5">
                    {photo.title}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {total > 1 && (
        <div className="relative z-20 mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
            aria-label="Karya sebelumnya"
            className="w-9 h-9 rounded-lg flex items-center justify-center glass-panel text-slate-300 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
          </button>

          <div className="flex items-center gap-1.5">
            {deckItems.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Pilih karya ${idx + 1}`}
                className="h-1.5 rounded-full transition-[width,background-color] duration-200"
                style={{
                  width: idx === activeIndex ? '24px' : '6px',
                  backgroundColor:
                    idx === activeIndex ? accent.primary : 'rgba(255,255,255,0.2)',
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
            aria-label="Karya berikutnya"
            className="w-9 h-9 rounded-lg flex items-center justify-center glass-panel text-slate-300 hover:text-white transition-colors"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
      )}
    </div>
  );
}
