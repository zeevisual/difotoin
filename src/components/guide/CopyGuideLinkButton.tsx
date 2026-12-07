'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, Share2 } from 'lucide-react';

export default function CopyGuideLinkButton() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    const url =
      typeof window !== 'undefined'
        ? `${window.location.origin}/panduan`
        : 'https://bukafoto.my.id/panduan';
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 font-jakarta font-bold text-xs uppercase tracking-wider border transition-all ${
        copied
          ? 'bg-emerald-400 text-slate-950 border-emerald-400'
          : 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.28)]'
      }`}
    >
      {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
      <span>{copied ? 'Link Panduan Disalin!' : 'Salin Link Panduan ke Klien'}</span>
    </button>
  );
}
