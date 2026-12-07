'use client';

import React from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import {
  GUIDE_TRACKS,
  GuideStepItem,
  GuideTrackId,
} from '@/utils/client-guide-steps';

interface GuideTrackTabsProps {
  activeTrack: GuideTrackId;
  compact?: boolean;
  onSelectTrack: (track: GuideTrackId) => void;
}

export function GuideTrackTabs({
  activeTrack,
  compact = false,
  onSelectTrack,
}: GuideTrackTabsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {GUIDE_TRACKS.map((track) => {
        const isActive = track.id === activeTrack;
        return (
          <button
            key={track.id}
            type="button"
            onClick={() => onSelectTrack(track.id)}
            className={`min-h-[48px] text-left px-4 py-3 border transition-all duration-300 ${
              isActive
                ? 'bg-cyan-400/15 border-cyan-400 text-white shadow-[0_0_24px_rgba(34,211,238,0.16)]'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07] hover:border-white/20'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] tracking-[0.2em] text-cyan-300 uppercase">
                {track.accentLabel}
              </span>
              {isActive && (
                <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgb(var(--accent-400))]" />
              )}
            </div>
            <p className="font-jakarta font-bold text-sm sm:text-base mt-0.5 text-white">
              {track.label}
            </p>
            {!compact && (
              <p className="font-jakarta text-[11px] text-slate-400 mt-0.5">
                {track.subtitle}
              </p>
            )}
          </button>
        );
      })}
    </div>
  );
}

interface GuidePlaybackBarProps {
  isPlaying: boolean;
  isLastStep: boolean;
  onPrev: () => void;
  onTogglePlay: () => void;
  onNext: () => void;
}

export function GuidePlaybackBar({
  isPlaying,
  isLastStep,
  onPrev,
  onTogglePlay,
  onNext,
}: GuidePlaybackBarProps) {
  return (
    <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/10">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Langkah sebelumnya"
          className="w-11 h-11 flex items-center justify-center bg-white/5 hover:bg-white/15 border border-white/15 text-white transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Jeda animasi' : 'Putar otomatis'}
          className="h-11 px-3.5 inline-flex items-center gap-1.5 bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-jakarta font-semibold text-slate-200 transition-colors"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5 text-cyan-400" />
              <span>Jeda</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 text-cyan-400" />
              <span>Putar</span>
            </>
          )}
        </button>
      </div>

      <button
        type="button"
        onClick={onNext}
        className="h-11 px-4 inline-flex items-center gap-1.5 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-jakarta font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_16px_rgba(34,211,238,0.28)]"
      >
        <span>{isLastStep ? 'Ulangi' : 'Lanjut'}</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

interface GuideStepPillsProps {
  steps: GuideStepItem[];
  stepIndex: number;
  onSelectStep: (idx: number) => void;
}

export function GuideStepPills({
  steps,
  stepIndex,
  onSelectStep,
}: GuideStepPillsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
      {steps.map((step, idx) => {
        const isCurrent = idx === stepIndex;
        return (
          <button
            key={step.id}
            type="button"
            onClick={() => onSelectStep(idx)}
            className={`min-h-[44px] px-3 py-2 text-left border transition-all ${
              isCurrent
                ? 'bg-cyan-400/15 border-cyan-400/70 text-white'
                : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/[0.05]'
            }`}
          >
            <span className="block font-mono text-[9px] text-cyan-300">
              0{step.stepNumber}
            </span>
            <span className="block font-jakarta font-semibold text-[11px] truncate">
              {step.title}
            </span>
          </button>
        );
      })}
    </div>
  );
}
