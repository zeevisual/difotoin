'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { BookOpen, ExternalLink, X } from 'lucide-react';
import ClientGuidePlayer from '@/components/guide/ClientGuidePlayer';
import { GuideTrackId } from '@/utils/client-guide-steps';

interface ClientGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTrack?: GuideTrackId;
}

export default function ClientGuideModal({
  isOpen,
  onClose,
  defaultTrack = 'proofing',
}: ClientGuideModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleEsc);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-5 bg-[#02050B]/85 backdrop-blur-md animate-fade-up"
      role="dialog"
      aria-modal="true"
      aria-label="Panduan Penggunaan Klien Bukafoto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto glass-panel border border-cyan-400/35 bg-[#060D1A]/95 shadow-[0_24px_80px_rgba(0,0,0,0.75)] p-5 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-white/10">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-cyan-300 font-mono text-[10px] tracking-[0.22em] uppercase">
              <BookOpen className="w-3.5 h-3.5" />
              <span>PANDUAN INTERAKTIF KLIEN</span>
            </div>
            <h2 className="font-jakarta font-extrabold text-lg sm:text-2xl text-white">
              Cara Pilih Foto &amp; Atur Album Digital
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/panduan"
              onClick={onClose}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/15 border border-white/15 text-[11px] font-jakarta font-semibold text-slate-200 transition-colors"
            >
              <span>Halaman Penuh</span>
              <ExternalLink className="w-3 h-3 text-cyan-400" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup panduan"
              className="w-11 h-11 flex items-center justify-center bg-white/5 hover:bg-white/15 border border-white/15 text-slate-200 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <ClientGuidePlayer defaultTrack={defaultTrack} compact />
      </div>
    </div>
  );
}
