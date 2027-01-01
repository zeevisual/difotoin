'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function ZeevisualWatermark() {
  const pathname = usePathname();
  if (pathname?.endsWith('/link')) return null;

  return (
    <div className="fixed bottom-4 left-4 z-40 pointer-events-auto select-none">
      <Link
        href="/"
        data-cursor="ZEEVISUAL"
        className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#080c16]/85 hover:bg-[#0d1322] backdrop-blur-md border border-white/10 hover:border-white/20 transition-colors"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
        <span className="font-jakarta text-xs text-slate-400 group-hover:text-slate-200 transition-colors">
          Crafted by <span className="text-slate-200 font-medium">Zeevisual</span>
        </span>
      </Link>
    </div>
  );
}
