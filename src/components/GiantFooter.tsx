import React from 'react';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';

interface GiantFooterProps {
  studioName?: string;
  studioSlug?: string;
}

export function GiantFooter({
  studioName = 'Zeevisual',
  studioSlug = 'zeevisual',
}: GiantFooterProps) {
  return (
    <footer className="w-full bg-[#05070B]/65 backdrop-blur-xl border-t border-white/10 pt-12 pb-16 sm:pb-10 px-4 md:px-10 mt-20 relative overflow-hidden select-none">
      {/* Subtle top ambient glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

      <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
        <span className="font-jakarta font-semibold text-[11px] tracking-[0.3em] text-slate-400 uppercase mb-4">
          {studioName.toUpperCase()} • DIGITAL PHOTO ARCHIVE &amp; PROOFING
        </span>

        {/* Translucent Futuristic Giant Typography */}
        <div className="w-full border-b border-white/10 pb-4 my-1 group">
          <h2
            className="font-anton uppercase tracking-[0.08em] leading-[0.88] w-full text-center bg-gradient-to-b from-white/25 via-cyan-200/10 to-white/[0.02] bg-clip-text text-transparent transition-all duration-700 group-hover:from-cyan-300/35 group-hover:to-white/[0.05]"
            style={{
              fontSize: 'clamp(3.4rem, 13vw, 10rem)',
            }}
          >
            {studioName.length <= 12 ? studioName.toUpperCase() : 'BUKAFOTO'}
          </h2>
        </div>

        {/* Clean 3-Column Futuristic Footer Bar + Permanent "Crafted by Zeevisual" Watermark */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 pt-6 font-jakarta text-xs tracking-wider text-slate-400">
          <div className="flex items-center gap-2 text-white font-semibold uppercase tracking-[0.18em]">
            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
            <span>{studioName.toUpperCase()}</span>
          </div>

          {/* Permanent Zeevisual Platform Credit Watermark */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-[11px] text-slate-300">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>
              Platform Crafted &amp; Engineered by{' '}
              <strong className="text-cyan-300 font-bold tracking-wider uppercase">
                Zeevisual
              </strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-slate-300 uppercase tracking-widest text-[11px]">
            <Link
              href="/panduan"
              className="hover:text-cyan-400 transition-colors"
            >
              Panduan Klien
            </Link>
            <Link
              href="/studio/dashboard"
              className="hover:text-cyan-400 transition-colors"
            >
              Studio Login
            </Link>
            <Link
              href={`/${studioSlug}/aida-fitri-harahab`}
              className="hover:text-cyan-400 transition-colors"
            >
              Proofing
            </Link>
            <Link
              href="/terms"
              className="hover:text-cyan-400 transition-colors"
            >
              Syarat
            </Link>
            <Link
              href="/privacy"
              className="hover:text-cyan-400 transition-colors"
            >
              Privasi
            </Link>
            <Link
              href="/refund"
              className="hover:text-cyan-400 transition-colors"
            >
              Refund &amp; Kontak
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default GiantFooter;
