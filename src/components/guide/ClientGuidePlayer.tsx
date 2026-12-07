'use client';

import React, { useEffect, useState } from 'react';
import { Lightbulb, Sparkles } from 'lucide-react';
import {
  CLIENT_GUIDE_STEPS,
  GUIDE_TRACKS,
  GuideTrackId,
} from '@/utils/client-guide-steps';
import ProofingGuideScenes from '@/components/guide/ProofingGuideScenes';
import AlbumGuideScenes from '@/components/guide/AlbumGuideScenes';
import {
  GuidePlaybackBar,
  GuideStepPills,
  GuideTrackTabs,
} from '@/components/guide/GuidePlayerControls';

interface ClientGuidePlayerProps {
  defaultTrack?: GuideTrackId;
  compact?: boolean;
}

const STEP_DURATION_MS = 5200;

export default function ClientGuidePlayer({
  defaultTrack = 'proofing',
  compact = false,
}: ClientGuidePlayerProps) {
  const [activeTrack, setActiveTrack] = useState<GuideTrackId>(defaultTrack);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [cycleKey, setCycleKey] = useState(0);

  const steps = CLIENT_GUIDE_STEPS[activeTrack];
  const currentStep = steps[stepIndex] || steps[0];
  const trackMeta =
    GUIDE_TRACKS.find((t) => t.id === activeTrack) || GUIDE_TRACKS[0];

  useEffect(() => {
    setActiveTrack(defaultTrack);
    setStepIndex(0);
    setCycleKey((prev) => prev + 1);
  }, [defaultTrack]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % steps.length);
      setCycleKey((prev) => prev + 1);
    }, STEP_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, steps.length, activeTrack]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'ArrowRight') {
        setStepIndex((prev) => (prev + 1) % steps.length);
        setCycleKey((prev) => prev + 1);
      } else if (e.key === 'ArrowLeft') {
        setStepIndex((prev) => (prev - 1 + steps.length) % steps.length);
        setCycleKey((prev) => prev + 1);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [steps.length]);

  function handleSelectTrack(track: GuideTrackId) {
    setActiveTrack(track);
    setStepIndex(0);
    setIsPlaying(true);
    setCycleKey((prev) => prev + 1);
  }

  function handleSelectStep(idx: number) {
    setStepIndex(idx);
    setCycleKey((prev) => prev + 1);
  }

  return (
    <div className="flex flex-col gap-5 w-full">
      <GuideTrackTabs
        activeTrack={activeTrack}
        compact={compact}
        onSelectTrack={handleSelectTrack}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 flex flex-col border border-white/15 bg-[#050912]/90 relative overflow-hidden min-h-[250px] sm:min-h-[275px]">
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_right,rgb(var(--accent-400)/0.14),transparent_60%)]" />

          <div className="relative z-10 grid grid-cols-4 gap-1.5 px-4 pt-3.5">
            {steps.map((s, idx) => {
              const isPast = idx < stepIndex;
              const isCurrent = idx === stepIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  aria-label={`Langkah ${idx + 1}: ${s.title}`}
                  className="h-1.5 bg-white/10 overflow-hidden cursor-pointer"
                >
                  <div
                    key={isCurrent ? `${s.id}-${cycleKey}` : s.id}
                    className={`h-full bg-cyan-400 origin-left ${
                      isPast || isCurrent ? 'w-full' : 'w-0'
                    }`}
                    style={
                      isCurrent && isPlaying
                        ? {
                            animation: `guideProgressFill ${STEP_DURATION_MS}ms linear forwards`,
                          }
                        : undefined
                    }
                  />
                </button>
              );
            })}
          </div>

          <div
            key={currentStep.id}
            className="relative z-10 flex-1 flex items-stretch animate-fade-up"
          >
            {currentStep.track === 'proofing' ? (
              <ProofingGuideScenes
                sceneKey={
                  currentStep.sceneKey as
                    | 'proofing-open'
                    | 'proofing-select'
                    | 'proofing-note'
                    | 'proofing-submit'
                }
              />
            ) : (
              <AlbumGuideScenes
                sceneKey={
                  currentStep.sceneKey as
                    | 'album-owner'
                    | 'album-curate'
                    | 'album-cover-pin'
                    | 'album-share'
                }
              />
            )}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-4 border border-white/10 bg-white/[0.025] p-5">
          <div key={currentStep.id} className="space-y-3 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-cyan-400/15 border border-cyan-400/35 text-cyan-300 font-mono text-[10px] tracking-[0.2em] uppercase">
              <Sparkles className="w-3 h-3" />
              <span>
                {trackMeta.shortLabel} • {currentStep.badge} / 0{steps.length}
              </span>
            </div>

            <h3 className="font-jakarta font-extrabold text-lg sm:text-xl text-white leading-snug">
              {currentStep.title}
            </h3>

            <p className="font-jakarta text-xs sm:text-sm text-slate-300 leading-relaxed">
              {currentStep.description}
            </p>

            <div className="flex items-start gap-2.5 p-3 bg-cyan-400/[0.07] border border-cyan-400/25">
              <Lightbulb className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
              <p className="font-jakarta text-[11px] sm:text-xs text-cyan-100/90 leading-relaxed">
                <strong className="text-cyan-300">Tips: </strong>
                {currentStep.tip}
              </p>
            </div>
          </div>

          <GuidePlaybackBar
            isPlaying={isPlaying}
            isLastStep={stepIndex === steps.length - 1}
            onPrev={() =>
              handleSelectStep((stepIndex - 1 + steps.length) % steps.length)
            }
            onTogglePlay={() => setIsPlaying((prev) => !prev)}
            onNext={() => handleSelectStep((stepIndex + 1) % steps.length)}
          />
        </div>
      </div>

      <GuideStepPills
        steps={steps}
        stepIndex={stepIndex}
        onSelectStep={handleSelectStep}
      />
    </div>
  );
}
