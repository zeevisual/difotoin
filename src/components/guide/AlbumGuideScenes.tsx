'use client';

import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Eye,
  KeyRound,
  Lock,
  Move,
  Share2,
  Sparkles,
  Users,
} from 'lucide-react';

interface AlbumSceneProps {
  sceneKey:
    | 'album-owner'
    | 'album-curate'
    | 'album-cover-pin'
    | 'album-share';
}

export default function AlbumGuideScenes({ sceneKey }: AlbumSceneProps) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    setTick(0);
    const id = window.setInterval(() => {
      setTick((prev) => (prev + 1) % 4);
    }, 1150);
    return () => window.clearInterval(id);
  }, [sceneKey]);

  if (sceneKey === 'album-owner') {
    const unlocked = tick >= 1;
    return (
      <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 select-none">
        <div className="flex items-center justify-between gap-2 bg-black/50 border border-white/10 px-3 py-2">
          <div className="font-mono text-[10px] text-slate-300 truncate">
            bukafoto.my.id/aida
            <span
              className={`ml-0.5 px-1 py-0.5 transition-colors duration-500 ${
                unlocked
                  ? 'bg-cyan-400/25 text-cyan-200 font-bold'
                  : 'text-slate-500'
              }`}
            >
              ?t=OWNER_TOKEN
            </span>
          </div>
          <KeyRound
            className={`w-3.5 h-3.5 shrink-0 transition-all duration-500 ${
              unlocked ? 'text-cyan-400 scale-110' : 'text-slate-500'
            }`}
          />
        </div>

        <div className="my-3 grid grid-cols-2 gap-2">
          {[
            { icon: Move, label: 'Geser & Ganti Sampul' },
            { icon: Users, label: 'Kurasi Foto Tamu' },
            { icon: Lock, label: 'Kunci PIN 4-Digit' },
            { icon: Share2, label: 'Salin Link Tamu' },
          ].map(({ icon: Icon, label }, idx) => (
            <div
              key={label}
              className={`flex items-center gap-2 px-2.5 py-2 border transition-all duration-500 ${
                unlocked && tick >= idx
                  ? 'bg-cyan-400/15 border-cyan-400/45 text-white'
                  : 'bg-white/[0.03] border-white/10 text-slate-400'
              }`}
            >
              <Icon className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span className="font-jakarta text-[10px] font-semibold truncate">
                {label}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="text-cyan-300">MODE PEMILIK AKTIF</span>
          <span className="text-slate-400">Hanya Anda yang bisa edit</span>
        </div>
      </div>
    );
  }

  if (sceneKey === 'album-curate') {
    const visibleFlags = [
      true,
      tick >= 1,
      true,
      tick >= 2,
    ];
    const visibleCount = visibleFlags.filter(Boolean).length;

    return (
      <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 select-none">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-jakarta text-[10px] font-bold text-cyan-300 bg-cyan-400/15 border border-cyan-400/35 px-2.5 py-1">
            <Sparkles className="w-3 h-3" />
            Pakai Pilihan Edit
          </span>
          <span className="font-mono text-[10px] text-slate-200">
            Tampil ke Tamu: <strong className="text-cyan-300">{visibleCount}/4</strong>
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2 my-3">
          {visibleFlags.map((isVisible, idx) => (
            <div
              key={idx}
              className={`relative aspect-[3/4] border transition-all duration-500 overflow-hidden ${
                isVisible
                  ? 'bg-gradient-to-br from-cyan-500/35 via-slate-800 to-slate-950 border-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.24)]'
                  : 'bg-slate-900/70 border-white/10 opacity-45 grayscale'
              }`}
            >
              <div
                className={`absolute top-1.5 right-1.5 w-4 h-4 flex items-center justify-center border text-[9px] transition-all ${
                  isVisible
                    ? 'bg-cyan-400 border-cyan-400 text-slate-950'
                    : 'bg-black/60 border-white/25 text-transparent'
                }`}
              >
                <Check className="w-2.5 h-2.5" />
              </div>
              <div className="absolute inset-x-1 bottom-1 text-center font-mono text-[8px] text-white/90 bg-black/55 py-0.5">
                {isVisible ? 'TAMU' : 'PRIVAT'}
              </div>
            </div>
          ))}
        </div>

        <div className="text-[10px] font-jakarta text-slate-300 flex items-center justify-between">
          <span>Foto privat tidak terlihat oleh tamu</span>
          <Eye className="w-3.5 h-3.5 text-cyan-400" />
        </div>
      </div>
    );
  }

  if (sceneKey === 'album-cover-pin') {
    const pinDigits = ['2', '4', '0', '8'];
    const filled = Math.min(4, tick + 1);
    return (
      <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 select-none">
        <div className="grid grid-cols-5 gap-3 items-center flex-1">
          <div className="col-span-3 relative h-28 border border-cyan-400/45 overflow-hidden bg-gradient-to-br from-cyan-500/30 via-slate-800 to-indigo-950">
            <div className="absolute inset-0 flex items-center justify-center guide-cover-pan">
              <div className="w-14 h-14 rounded-full border-2 border-cyan-300/70 bg-cyan-400/15 flex items-center justify-center">
                <Move className="w-4 h-4 text-cyan-300" />
              </div>
            </div>
            <div className="absolute bottom-1.5 left-1.5 right-1.5 bg-black/65 px-2 py-1 font-mono text-[9px] text-cyan-200 flex items-center justify-between">
              <span>GESER SAMPUL</span>
              <span>Y: {tick % 2 === 0 ? '42%' : '58%'}</span>
            </div>
          </div>

          <div className="col-span-2 flex flex-col justify-center gap-2 bg-white/[0.03] border border-white/10 p-2.5 h-28">
            <div className="flex items-center gap-1.5 text-[9px] font-mono text-cyan-300 uppercase">
              <Lock className="w-3 h-3" />
              PIN TAMU
            </div>
            <div className="grid grid-cols-4 gap-1">
              {pinDigits.map((digit, idx) => (
                <div
                  key={idx}
                  className={`h-7 flex items-center justify-center font-mono text-xs font-bold border transition-all duration-300 ${
                    idx < filled
                      ? 'bg-cyan-400/20 border-cyan-400 text-white scale-105'
                      : 'bg-black/40 border-white/15 text-slate-600'
                  }`}
                >
                  {idx < filled ? digit : '•'}
                </div>
              ))}
            </div>
            <span className="text-[9px] font-jakarta text-slate-400">
              Opsional untuk privasi
            </span>
          </div>
        </div>
      </div>
    );
  }

  const copied = tick >= 2;
  return (
    <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 select-none">
      <div className="flex items-center justify-between gap-2 bg-[#060D1A] border border-cyan-400/35 px-3 py-2">
        <span className="font-mono text-[10px] text-cyan-200 truncate">
          https://bukafoto.my.id/aida-fitri-harahab
        </span>
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-1 font-jakarta font-bold text-[10px] uppercase shrink-0 transition-all duration-400 ${
            copied
              ? 'bg-emerald-400 text-slate-950 scale-105'
              : 'bg-cyan-400 text-slate-950'
          }`}
        >
          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          {copied ? 'Disalin!' : 'Salin Link'}
        </span>
      </div>

      <div className="my-2.5 flex items-center justify-center gap-2 perspective-[600px]">
        <div className="w-14 h-20 border border-white/15 bg-slate-800/80 -rotate-6 scale-90 opacity-65" />
        <div className="w-20 h-24 border-2 border-cyan-400 bg-gradient-to-br from-cyan-400/35 via-slate-800 to-indigo-950 shadow-[0_0_24px_rgba(34,211,238,0.3)] flex flex-col justify-end p-1.5 guide-float">
          <span className="font-mono text-[8px] text-cyan-200 uppercase">
            3D REVIEW
          </span>
        </div>
        <div className="w-14 h-20 border border-white/15 bg-slate-800/80 rotate-6 scale-90 opacity-65" />
      </div>

      <div className="flex items-center justify-between text-[10px] font-jakarta text-slate-300">
        <span>Tamu bisa lihat Review 3D &amp; unduh foto HD</span>
        <Share2 className="w-3.5 h-3.5 text-emerald-400" />
      </div>
    </div>
  );
}
