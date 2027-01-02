'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import {
  BIO_ACCENT_STYLES,
  BioAccentTheme,
  BioPortfolioItem,
} from '@/types/studio-bio';

interface BioPublicLightboxProps {
  items: BioPortfolioItem[];
  activeIndex: number | null;
  accentTheme: BioAccentTheme;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
  onBookClick: () => void;
}

export default function BioPublicLightbox({
  items,
  activeIndex,
  accentTheme,
  onClose,
  onChangeIndex,
  onBookClick,
}: BioPublicLightboxProps) {
  const accent = BIO_ACCENT_STYLES[accentTheme] || BIO_ACCENT_STYLES.gold;
  const [imgLoaded, setImgLoaded] = useState(false);

  const current =
    activeIndex !== null && items[activeIndex] ? items[activeIndex] : null;

  useEffect(() => {
    setImgLoaded(false);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex(((activeIndex ?? 0) + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex(((activeIndex ?? 0) - 1 + items.length) % items.length);
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !current) return null;

  const displaySrc = current.fullResUrl || current.imageUrl;

  return (
    <div
      className="fixed inset-0 z-[120] bg-[#04060A]/96 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Lightbox ${current.title}`}
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="w-full max-w-6xl mx-auto flex items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="font-mono text-xs font-bold px-2.5 py-1 rounded-full border"
            style={{
              background: accent.softBg,
              borderColor: accent.border,
              color: accent.text,
            }}
          >
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(items.length).padStart(2, '0')}
          </span>
          <div className="min-w-0">
            <p className="font-jakarta font-semibold text-sm text-white truncate">
              {current.title}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              {current.category}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup lightbox"
          className="w-10 h-10 rounded-lg bg-white/[0.08] hover:bg-white/[0.16] border border-white/10 flex items-center justify-center text-white transition-colors shrink-0"
        >
          <X className="w-5 h-5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Center Stage */}
      <div
        className="relative flex-1 w-full max-w-6xl mx-auto flex items-center justify-center my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={() =>
              onChangeIndex((activeIndex - 1 + items.length) % items.length)
            }
            aria-label="Foto sebelumnya"
            className="absolute left-0 sm:left-2 z-20 w-10 h-10 rounded-lg bg-black/65 hover:bg-black/85 border border-white/15 flex items-center justify-center text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
          </button>
        )}

        <div className="relative max-h-[72vh] max-w-full flex items-center justify-center">
          {/* Blur-up preview so lightbox never flashes empty */}
          {!imgLoaded && (
            <img
              src={current.imageUrl}
              alt=""
              aria-hidden="true"
              className="max-h-[72vh] max-w-full object-contain blur-md opacity-70"
            />
          )}
          <img
            src={displaySrc}
            alt={current.title}
            onLoad={() => setImgLoaded(true)}
            className={`max-h-[72vh] max-w-full object-contain shadow-[0_30px_90px_rgba(0,0,0,0.85)] transition-opacity duration-300 ${
              imgLoaded
                ? 'opacity-100 relative'
                : 'opacity-0 absolute inset-0 m-auto'
            }`}
          />
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Foto berikutnya"
            className="absolute right-0 sm:right-2 z-20 w-10 h-10 rounded-lg bg-black/65 hover:bg-black/85 border border-white/15 flex items-center justify-center text-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
          </button>
        )}
      </div>

      {/* Bottom Thumbnail Strip & Booking Shortcut */}
      <div
        className="w-full max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1">
          {items.map((it, idx) => (
            <button
              key={it.id}
              type="button"
              onClick={() => onChangeIndex(idx)}
              aria-label={`Pilih karya ${idx + 1}`}
              className={`w-10 h-12 shrink-0 overflow-hidden rounded-[4px] border transition-opacity ${
                idx === activeIndex
                  ? 'opacity-100'
                  : 'border-white/15 opacity-45 hover:opacity-80'
              }`}
              style={
                idx === activeIndex ? { borderColor: accent.primary } : undefined
              }
            >
              <img
                src={it.imageUrl}
                alt={it.title}
                className="w-full h-full object-cover object-top"
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onBookClick();
          }}
          className={`btn-futuristic shrink-0 inline-flex items-center gap-2 h-10 px-4 rounded-lg font-jakarta font-medium text-xs ${accent.solidBtn}`}
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
          <span>Booking sesi serupa</span>
        </button>
      </div>
    </div>
  );
}
