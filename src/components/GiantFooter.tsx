import React from 'react';
import Link from 'next/link';

interface GiantFooterProps {
  studioName?: string;
  studioSlug?: string;
}

export function GiantFooter({
  studioName = 'Zeevisual',
  studioSlug = 'zeevisual',
}: GiantFooterProps) {
  return (
    <footer className="w-full bg-[#05070B]/80 backdrop-blur-md border-t border-white/[0.08] pt-12 pb-16 sm:pb-10 px-4 md:px-10 mt-20 relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
        <span className="font-jakarta text-xs text-slate-400 mb-4">
          {studioName} — Album digital &amp; pilih foto klien
        </span>

        <div className="w-full border-b border-white/[0.08] pb-4 my-1">
          <h2
            className="font-jakarta font-semibold uppercase tracking-[-0.02em] leading-[0.9] w-full text-center text-white/[0.07]"
            style={{ fontSize: 'clamp(3.2rem, 12vw, 9.5rem)' }}
          >
            {studioName.length <= 12 ? studioName : 'Bukafoto'}
          </h2>
        </div>

        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 pt-6 font-jakarta text-xs text-slate-400">
          <div className="flex items-center gap-2 text-slate-200 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>{studioName}</span>
          </div>

          <span className="text-xs text-slate-400">
            Dibuat &amp; dikelola oleh <span className="text-slate-200 font-medium">Zeevisual</span>
          </span>

          <nav className="flex flex-wrap items-center justify-center gap-5 text-slate-300 text-xs">
            <Link href="/panduan" className="hover:text-white transition-colors whitespace-nowrap">
              Panduan
            </Link>
            <Link href="/studio/dashboard" className="hover:text-white transition-colors whitespace-nowrap">
              Login studio
            </Link>
            <Link href={`/${studioSlug}/aida-fitri-harahab`} className="hover:text-white transition-colors whitespace-nowrap">
              Proofing
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors whitespace-nowrap">
              Syarat
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors whitespace-nowrap">
              Privasi
            </Link>
            <Link href="/refund" className="hover:text-white transition-colors whitespace-nowrap">
              Refund
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export default GiantFooter;
