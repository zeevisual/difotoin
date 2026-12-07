'use client';

import React, { useState } from 'react';
import { HelpCircle } from 'lucide-react';
import ClientGuideModal from '@/components/ClientGuideModal';
import { GuideTrackId } from '@/utils/client-guide-steps';

interface ClientGuideButtonProps {
  defaultTrack?: GuideTrackId;
  label?: string;
  className?: string;
}

export default function ClientGuideButton({
  defaultTrack = 'proofing',
  label = 'Panduan',
  className = '',
}: ClientGuideButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`inline-flex items-center gap-1.5 bg-white/5 hover:bg-cyan-400/15 text-slate-200 hover:text-cyan-200 border border-white/15 hover:border-cyan-400/45 font-jakarta font-semibold text-[11px] sm:text-xs px-2.5 sm:px-3 py-2 transition-all ${className}`}
        title="Buka animasi panduan penggunaan untuk klien"
      >
        <HelpCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
        <span className="hidden sm:inline">{label}</span>
      </button>

      <ClientGuideModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        defaultTrack={defaultTrack}
      />
    </>
  );
}
