'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Sparkles } from 'lucide-react';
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
  const deckItems = items.slice(0, 5);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = deckItems.length;

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3600);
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
      {/* Ambient Radial Halo */}
      <div
        className="pointer-events-none absolute inset-0 -m-8 rounded-full blur-2xl"
        style={{
          background: `radial-gradient(circle at center, ${accent.glow}, transparent 68%)`,
        }}
      />

      {/* Top Glass Label */}
      <div
        className="relative z-20 mb-4 inline-flex items-center gap-2 px-3 py-1 glass-panel text-[10px] font-mono uppercase tracking-[0.2em]"
        style={{ color: accent.text, borderColor: accent.border }}
      >
        <Sparkles className="w-3 h-3" />
        <span>Portofolio 3D • {total} Karya Unggulan</span>
      </div>

      {/* 3D Floating Card Deck */}
      <div className="relative w-full h-[350px] sm:h-[400px] flex items-center justify-center [perspective:1200px]">
        {deckItems.map((photo, idx) => {
          const slot = getRelativeSlot(idx);
          const isCenter = slot === 0;
          const isLeft = slot === -1;
          const isRight = slot === 1;

          const transformStyle = isCenter
            ? 'translate3d(0px, -6px, 50px) rotateY(0deg) rotateZ(0deg) scale(1)'
            : isLeft
              ? 'translate3d(-122px, 18px, -40px) rotateY(18deg) rotateZ(-8deg) scale(0.82)'
              : isRight
                ? 'translate3d(122px, 18px, -40px) rotateY(-18deg) rotateZ(8deg) scale(0.82)'
                : 'translate3d(0px, 34px, -110px) scale(0.7)';

          const zIndex = isCenter ? 30 : isLeft || isRight ? 20 : 10;
          const opacity = isCenter ? 1 : isLeft || isRight ? 0.86 : 0.28;
          const floatClass = isCenter
            ? 'hero-album-float-a'
            : isLeft || isRight
              ? 'hero-album-float-b'
              : '';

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
                  'transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms ease',
              }}
              className="absolute w-[205px] sm:w-[235px] aspect-[3/4] text-left cursor-pointer focus:outline-none"
            >
              <div
                className={`relative w-full h-full overflow-hidden bg-[#060A13] border transition-shadow duration-500 ${floatClass}`}
                style={{
                  borderColor: isCenter ? accent.primary : 'rgba(255,255,255,0.22)',
                  boxShadow: isCenter
                    ? `0 24px 60px rgba(0,0,0,0.82), 0 0 36px ${accent.glow}`
                    : '0 18px 40px rgba(0,0,0,0.72)',
                }}
              >
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  loading="eager"
                  className="w-full h-full object-cover object-[50%_24%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04070E]/92 via-transparent to-[#04070E]/20" />

                {/* Top Sharp Frame Meta */}
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                      isCenter ? accent.solidBtn : 'bg-black/70 text-slate-200 border border-white/15'
                    }`}
                  >
                    #{String(idx + 1).padStart(2, '0')}
                  </span>
                  {isCenter && (
                    <span className="w-7 h-7 bg-black/70 border border-white/25 text-white flex items-center justify-center">
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

                {/* Bottom Glass Label */}
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <span
                    className="block font-mono text-[9px] tracking-[0.2em] uppercase"
                    style={{ color: accent.text }}
                  >
                    {photo.category}
                  </span>
                  <span className="block font-jakarta font-bold text-xs text-white truncate mt-0.5">
                    {photo.title}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Controls */}
      {total > 1 && (
        <div className="relative z-20 mt-3 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
            aria-label="Karya sebelumnya"
            className="w-9 h-9 flex items-center justify-center glass-panel border border-white/15 hover:border-white/40 text-slate-200 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {deckItems.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Pilih karya ${idx + 1}`}
                className="h-1.5 transition-all duration-300"
                style={{
                  width: idx === activeIndex ? '26px' : '8px',
                  backgroundColor:
                    idx === activeIndex ? accent.primary : 'rgba(255,255,255,0.22)',
                  boxShadow:
                    idx === activeIndex ? `0 0 8px ${accent.primary}` : 'none',
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
            aria-label="Karya berikutnya"
            className="w-9 h-9 flex items-center justify-center glass-panel border border-white/15 hover:border-white/40 text-slate-200 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
