'use client';

import React, { useEffect, useState } from 'react';
import {
  Check,
  FolderOpen,
  Heart,
  MessageSquarePlus,
  MousePointerClick,
  Send,
  Sparkles,
  ZoomIn,
} from 'lucide-react';

interface ProofingSceneProps {
  sceneKey: 'proofing-open' | 'proofing-select' | 'proofing-note' | 'proofing-submit';
}

const SAMPLE_PHOTOS = [
  { id: 'IMG_4021.JPG', tint: 'from-cyan-500/35 via-slate-800 to-indigo-900/60' },
  { id: 'IMG_4028.JPG', tint: 'from-amber-400/30 via-slate-800 to-slate-900' },
  { id: 'IMG_4035.JPG', tint: 'from-emerald-400/30 via-slate-800 to-cyan-950' },
  { id: 'IMG_4042.JPG', tint: 'from-rose-400/30 via-slate-800 to-slate-900' },
];

export default function ProofingGuideScenes({ sceneKey }: ProofingSceneProps) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    setTick(0);
    const id = window.setInterval(() => setTick((prev) => (prev + 1) % 4), 1150);
    return () => window.clearInterval(id);
  }, [sceneKey]);

  if (sceneKey === 'proofing-open') {
    const activeTab = tick >= 2 ? 1 : 0;
    return (
      <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 select-none">
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgb(var(--accent-400))]" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-slate-300 uppercase">
              bukafoto.my.id/studio/ranzani
            </span>
          </div>
          <span className="font-mono text-[10px] px-2 py-0.5 bg-cyan-400/15 text-cyan-300 border border-cyan-400/30">
            234 FOTO
          </span>
        </div>

        <div className="my-3 flex flex-wrap items-center gap-1.5 relative">
          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-400 mr-1">
            <FolderOpen className="w-3 h-3 text-cyan-400" />
            FOLDER:
          </span>
          {['Semua (234)', 'Sesi Outdoor (72)'].map((label, idx) => {
            const isActive = activeTab === idx;
            return (
              <div
                key={label}
                className={`px-2.5 py-1 text-[10px] font-jakarta font-bold border transition-all duration-500 ${
                  isActive
                    ? 'bg-cyan-400 text-slate-950 border-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.35)]'
                    : 'bg-white/[0.04] text-slate-300 border-white/10'
                }`}
              >
                {label}
              </div>
            );
          })}

          <div
            className="pointer-events-none absolute -bottom-3 left-28 guide-cursor z-20"
            style={{ '--tx': '44px', '--ty': '-10px' } as React.CSSProperties}
          >
            <div className="relative">
              <span className="absolute -inset-2 rounded-full border border-cyan-300 guide-ripple" />
              <MousePointerClick className="w-4 h-4 text-cyan-300 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {SAMPLE_PHOTOS.map((photo, idx) => (
            <div
              key={photo.id}
              className={`relative aspect-[3/4] border overflow-hidden transition-all duration-500 bg-gradient-to-br ${photo.tint} ${
                activeTab === 1 && idx >= 2
                  ? 'border-cyan-400/70 scale-[1.03] shadow-[0_0_16px_rgba(34,211,238,0.2)]'
                  : 'border-white/10 opacity-80'
              }`}
            >
              <div className="absolute inset-x-1.5 bottom-1.5 bg-black/55 backdrop-blur-sm px-1.5 py-0.5 font-mono text-[8px] text-slate-200 truncate">
                {activeTab === 1 ? `OUT_${idx + 11}.JPG` : photo.id}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (sceneKey === 'proofing-select') {
    const selectedCount = Math.min(3, tick + 1);
    return (
      <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 select-none">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">
            TAP IKON HATI
          </span>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-cyan-400/15 border border-cyan-400/40 font-mono text-[11px] font-bold text-white transition-all">
            <Heart className="w-3 h-3 text-cyan-400 fill-cyan-400" />
            <span>{selectedCount} / 10</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 my-3">
          {SAMPLE_PHOTOS.slice(0, 3).map((photo, idx) => {
            const isPicked = idx < selectedCount;
            return (
              <div
                key={photo.id}
                className={`relative aspect-[4/5] border overflow-hidden transition-all duration-500 bg-gradient-to-br ${photo.tint} ${
                  isPicked
                    ? 'border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.28)] scale-[1.02]'
                    : 'border-white/15 opacity-75'
                }`}
              >
                {isPicked && (
                  <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-cyan-400 text-slate-950 font-mono font-bold text-[9px] flex items-center gap-0.5">
                    <Check className="w-2.5 h-2.5" /> #{idx + 1}
                  </div>
                )}
                <div className="absolute top-1.5 right-1.5 flex items-center gap-1">
                  <span className="w-5 h-5 bg-black/55 border border-white/15 flex items-center justify-center text-white/80">
                    <ZoomIn className="w-2.5 h-2.5" />
                  </span>
                  <span
                    className={`w-5 h-5 flex items-center justify-center transition-all duration-300 ${
                      isPicked ? 'bg-cyan-400 text-slate-950 scale-110' : 'bg-black/60 text-white border border-white/20'
                    }`}
                  >
                    <Heart className={`w-2.5 h-2.5 ${isPicked ? 'fill-slate-950' : ''}`} />
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-black/65 px-2 py-1 font-mono text-[8px] text-slate-200 truncate">
                  {photo.id}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-[10px] font-jakarta text-slate-300 bg-white/[0.03] border border-white/10 px-3 py-1.5">
          <span>Tersimpan otomatis ke cloud</span>
          <span className="text-cyan-300 font-mono">SYNC OK</span>
        </div>
      </div>
    );
  }

  if (sceneKey === 'proofing-note') {
    const typedText = [
      'Haluskan pencahayaan...',
      'Haluskan pencahayaan & tone hangat',
      'Haluskan pencahayaan & tone hangat ✨',
      'Tersimpan untuk IMG_4021.JPG',
    ][tick];

    return (
      <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 select-none">
        <div className="flex items-center gap-3">
          <div className="w-16 h-20 shrink-0 border border-cyan-400/70 bg-gradient-to-br from-cyan-500/35 via-slate-800 to-indigo-900/70 relative overflow-hidden">
            <span className="absolute top-1 left-1 px-1 py-0.5 bg-cyan-400 text-slate-950 font-mono font-bold text-[8px]">
              #1
            </span>
          </div>
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-cyan-300 font-bold">
                IMG_4021.JPG
              </span>
              <span className="inline-flex items-center gap-1 text-[9px] font-jakarta text-cyan-300 bg-cyan-400/10 border border-cyan-400/30 px-2 py-0.5">
                <MessageSquarePlus className="w-2.5 h-2.5" />+ Catatan
              </span>
            </div>
            <div className="p-2.5 bg-[#050810] border border-cyan-400/40 text-[11px] font-jakarta text-slate-100 min-h-[48px] flex items-center">
              <span>{typedText}</span>
              <span className="inline-block w-1.5 h-3.5 bg-cyan-400 ml-1 animate-pulse" />
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 pt-2.5 border-t border-white/10">
          <span className="text-[10px] font-jakarta text-slate-400">
            Catatan langsung terikat ke nama file foto
          </span>
          <span
            className={`px-3 py-1 font-jakarta font-bold text-[10px] uppercase tracking-wider transition-all duration-300 ${
              tick === 3 ? 'bg-emerald-400 text-slate-950' : 'bg-cyan-400 text-slate-950'
            }`}
          >
            {tick === 3 ? 'Tersimpan ✓' : 'Simpan Catatan'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 select-none">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] text-cyan-300 uppercase tracking-widest flex items-center gap-1.5">
          <Sparkles className="w-3 h-3" />
          FORMAT SIAP LIGHTROOM
        </span>
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-1 font-jakarta font-bold text-[10px] uppercase transition-all duration-500 ${
            tick >= 2
              ? 'bg-emerald-400 text-slate-950 shadow-[0_0_16px_rgba(52,211,153,0.45)] scale-105'
              : 'bg-cyan-400 text-slate-950'
          }`}
        >
          <Send className="w-3 h-3" />
          {tick >= 2 ? 'Terkirim ke WA!' : 'Kirim Pilihan'}
        </span>
      </div>

      <div className="my-2.5 p-3 bg-[#06121A] border border-emerald-400/35 space-y-1.5 font-mono text-[10px] text-slate-200 guide-float">
        <div className="text-emerald-300 font-bold">
          WhatsApp Fotografer • Daftar Pilihan (10 Foto)
        </div>
        <div className="text-slate-300 leading-relaxed">
          1. IMG_4021.JPG — &ldquo;Tone hangat&rdquo;
          <br />
          2. IMG_4028.JPG
          <br />
          3. IMG_4035.JPG ... (urut otomatis)
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] font-jakarta text-slate-400">
        <span>Galeri terkunci rapi setelah kirim</span>
        <span className="text-emerald-300 font-mono">100% AKURAT</span>
      </div>
    </div>
  );
}
