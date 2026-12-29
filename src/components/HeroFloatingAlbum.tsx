'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check, ChevronLeft, ChevronRight, Heart, Sparkles } from 'lucide-react';

interface HeroModelPhoto {
  id: string;
  src: string;
  filename: string;
  title: string;
  tag: string;
  objectPos?: string;
}

const HERO_MODEL_PHOTOS: HeroModelPhoto[] = [
  {
    id: 'm1',
    src: '/hero-album/model-1.jpg',
    filename: 'BF_0104.JPG',
    title: 'Crimson Veil Silhouette',
    tag: 'Editorial Portrait',
    objectPos: '50% 28%',
  },
  {
    id: 'm2',
    src: '/hero-album/model-2.jpg',
    filename: 'BF_0118.JPG',
    title: 'Starburst Night Frame',
    tag: 'Wisuda',
    objectPos: '50% 52%',
  },
  {
    id: 'm3',
    src: '/hero-album/model-3.jpg',
    filename: 'BF_0132.JPG',
    title: 'Terracotta Wall Session',
    tag: 'Wisuda',
    objectPos: '50% 35%',
  },
  {
    id: 'm4',
    src: '/hero-album/model-4.jpg',
    filename: 'BF_0149.JPG',
    title: 'Sunlit Campus Portrait',
    tag: 'Wisuda',
    objectPos: '50% 52%',
  },
  {
    id: 'm5',
    src: '/hero-album/model-5.jpg',
    filename: 'BF_0162.JPG',
    title: 'Grand Chandelier Hall',
    tag: 'Wisuda',
    objectPos: '50% 48%',
  },
  {
    id: 'm6',
    src: '/hero-album/model-6.jpg',
    filename: 'BF_0175.JPG',
    title: 'Archway Sapphire Kebaya',
    tag: 'Wisuda',
    objectPos: '50% 56%',
  },
];

export default function HeroFloatingAlbum() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_MODEL_PHOTOS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const total = HERO_MODEL_PHOTOS.length;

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
      {/* Ambient Radial Halo behind floating album */}
      <div className="pointer-events-none absolute inset-0 -m-6 rounded-full bg-[radial-gradient(circle_at_center,rgb(var(--accent-400)/0.22),transparent_68%)] blur-2xl" />

      {/* Floating Top Label */}
      <div className="relative z-20 mb-4 inline-flex items-center gap-2 px-3 py-1 glass-panel border border-cyan-400/35 text-[10px] font-mono uppercase tracking-[0.2em] text-cyan-300">
        <Sparkles className="w-3 h-3" />
        <span>Album Digital 3D • Pratinjau Model</span>
      </div>

      {/* 3D Floating Card Deck */}
      <div className="relative w-full h-[360px] sm:h-[400px] flex items-center justify-center [perspective:1200px]">
        {HERO_MODEL_PHOTOS.map((photo, idx) => {
          const slot = getRelativeSlot(idx);
          const isCenter = slot === 0;
          const isLeft = slot === -1;
          const isRight = slot === 1;

          const transformStyle = isCenter
            ? 'translate3d(0px, -6px, 50px) rotateY(0deg) rotateZ(0deg) scale(1)'
            : isLeft
              ? 'translate3d(-128px, 20px, -40px) rotateY(18deg) rotateZ(-8deg) scale(0.82)'
              : isRight
                ? 'translate3d(128px, 20px, -40px) rotateY(-18deg) rotateZ(8deg) scale(0.82)'
                : 'translate3d(0px, 34px, -110px) scale(0.7)';

          const zIndex = isCenter ? 30 : isLeft || isRight ? 20 : 10;
          const opacity = isCenter ? 1 : isLeft || isRight ? 0.88 : 0.3;
          const floatClass = isCenter
            ? 'hero-album-float-a'
            : isLeft || isRight
              ? 'hero-album-float-b'
              : '';

          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Lihat foto ${photo.title}`}
              style={{
                transform: transformStyle,
                zIndex,
                opacity,
                transition:
                  'transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms ease',
              }}
              className="absolute w-[205px] sm:w-[230px] aspect-[3/4] text-left cursor-pointer focus:outline-none"
            >
              <div
                className={`relative w-full h-full overflow-hidden bg-[#070B14] border transition-shadow duration-500 ${floatClass} ${
                  isCenter
                    ? 'border-cyan-400/80 shadow-[0_24px_60px_rgba(0,0,0,0.78),0_0_32px_rgb(var(--accent-400)/0.28)]'
                    : 'border-white/25 shadow-[0_18px_40px_rgba(0,0,0,0.7)]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: photo.objectPos || '50% 35%' }}
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050811]/90 via-transparent to-[#050811]/20" />

                {/* Top Selection Pill */}
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 font-mono text-[10px] font-bold ${
                      isCenter
                        ? 'bg-cyan-400 text-slate-950'
                        : 'bg-black/65 text-slate-200 border border-white/15'
                    }`}
                  >
                    <Check className="w-2.5 h-2.5" /> #{idx + 1}
                  </span>
                  <span
                    className={`w-7 h-7 flex items-center justify-center ${
                      isCenter
                        ? 'bg-cyan-400 text-slate-950'
                        : 'bg-black/60 text-white/90 border border-white/20'
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${isCenter ? 'fill-slate-950' : ''}`}
                    />
                  </span>
                </div>

                {/* Bottom Editorial Label */}
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <span className="block font-mono text-[9px] text-cyan-300 tracking-[0.18em] uppercase">
                    {photo.filename} • {photo.tag}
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

      {/* Compact Controls + Direct Album Link */}
      <div className="relative z-20 mt-3 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
          aria-label="Foto sebelumnya"
          className="w-9 h-9 flex items-center justify-center glass-panel border border-white/15 hover:border-cyan-400/60 text-slate-200 hover:text-cyan-300 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1.5">
          {HERO_MODEL_PHOTOS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Pilih slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? 'w-7 bg-cyan-400 shadow-[0_0_8px_rgb(var(--accent-400))]'
                  : 'w-2 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
          aria-label="Foto berikutnya"
          className="w-9 h-9 flex items-center justify-center glass-panel border border-white/15 hover:border-cyan-400/60 text-slate-200 hover:text-cyan-300 transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <Link
          href="/aida-fitri-harahab?t=mhttesqg7rjx"
          className="hidden sm:inline-flex items-center px-3 h-9 glass-panel border border-cyan-400/35 hover:bg-cyan-400/15 text-[10px] font-jakarta font-bold uppercase tracking-wider text-cyan-300 transition-colors"
        >
          Lihat Album
        </Link>
      </div>
    </div>
  );
}
