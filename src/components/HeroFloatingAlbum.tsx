'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check, ChevronLeft, ChevronRight, Heart } from 'lucide-react';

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
    tag: 'Portrait',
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
    }, 3800);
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
      <div className="relative z-20 mb-4 font-mono text-xs text-slate-400 tabular-nums">
        Pratinjau album digital 3D · {String(activeIndex + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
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
              ? 'translate3d(-124px, 16px, -40px) rotateY(16deg) rotateZ(-6deg) scale(0.84)'
              : isRight
                ? 'translate3d(124px, 16px, -40px) rotateY(-16deg) rotateZ(6deg) scale(0.84)'
                : 'translate3d(0px, 32px, -110px) scale(0.72)';

          const zIndex = isCenter ? 30 : isLeft || isRight ? 20 : 10;
          const opacity = isCenter ? 1 : isLeft || isRight ? 0.8 : 0.22;
          const floatClass = isCenter ? 'hero-album-float-a' : '';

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
                  'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 400ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="absolute w-[208px] sm:w-[232px] aspect-[3/4] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <div
                className={`relative w-full h-full overflow-hidden rounded-[6px] bg-[#070B14] border ${floatClass} ${
                  isCenter
                    ? 'border-cyan-400/70 shadow-[0_24px_48px_rgba(0,0,0,0.65)]'
                    : 'border-white/15 shadow-[0_16px_32px_rgba(0,0,0,0.55)]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: photo.objectPos || '50% 35%' }}
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050811]/90 via-transparent to-[#050811]/15" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] font-mono text-[11px] font-medium tabular-nums ${
                      isCenter
                        ? 'bg-cyan-400 text-slate-950'
                        : 'bg-black/65 text-slate-200 border border-white/10'
                    }`}
                  >
                    <Check className="w-3 h-3" strokeWidth={1.75} />
                    {idx + 1}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-[4px] flex items-center justify-center ${
                      isCenter
                        ? 'bg-cyan-400 text-slate-950'
                        : 'bg-black/60 text-white/90 border border-white/15'
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${isCenter ? 'fill-slate-950' : ''}`}
                      strokeWidth={1.5}
                    />
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-3">
                  <span className="block font-mono text-[11px] text-cyan-300 truncate tabular-nums">
                    {photo.filename} · {photo.tag}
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

      <div className="relative z-20 mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
          aria-label="Foto sebelumnya"
          className="w-9 h-9 rounded-lg flex items-center justify-center glass-panel text-slate-300 hover:text-white transition-colors"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
        </button>

        <div className="flex items-center gap-1.5">
          {HERO_MODEL_PHOTOS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Pilih slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                idx === activeIndex
                  ? 'w-6 bg-cyan-400'
                  : 'w-1.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
          aria-label="Foto berikutnya"
          className="w-9 h-9 rounded-lg flex items-center justify-center glass-panel text-slate-300 hover:text-white transition-colors"
        >
          <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
        </button>

        <Link
          href="/aida-fitri-harahab?t=mhttesqg7rjx"
          className="hidden sm:inline-flex items-center px-3 h-9 rounded-lg glass-panel text-xs font-jakarta font-medium text-slate-200 hover:text-white whitespace-nowrap transition-colors"
        >
          Lihat album
        </Link>
      </div>
    </div>
  );
}
