'use client';

import React from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowLeft, FolderSearch } from 'lucide-react';
import GiantFooter from '@/components/GiantFooter';

interface GalleryNotFoundCardProps {
  slug: string;
  studioSlug?: string;
}

export default function GalleryNotFoundCard({
  slug,
  studioSlug,
}: GalleryNotFoundCardProps) {
  return (
    <div className="min-h-screen flex flex-col futuristic-canvas text-slate-100">
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg glass-panel-strong border border-amber-400/35 rounded-2xl p-7 text-center flex flex-col items-center gap-4 shadow-2xl">
          <div className="w-12 h-12 rounded-2xl bg-amber-400/15 border border-amber-400/40 text-amber-300 flex items-center justify-center">
            <FolderSearch className="w-6 h-6" />
          </div>
          <h1 className="font-fraunces font-bold text-2xl text-white">
            Galeri Belum Ditemukan di Server
          </h1>
          <p className="font-jakarta text-xs sm:text-sm text-slate-300 leading-relaxed">
            Link galeri{' '}
            <code className="px-2 py-0.5 rounded bg-white/10 text-cyan-300 font-mono">
              {studioSlug ? `/${studioSlug}/${slug}` : `/${slug}`}
            </code>{' '}
            belum tersimpan di database cloud (kemungkinan database Supabase
            sedang nonaktif/terputus saat fotografer membuat link).
          </p>
          <div className="w-full p-3.5 rounded-xl bg-amber-400/10 border border-amber-400/25 text-left font-jakarta text-xs text-amber-200 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
            <span>
              Minta fotografer membuka <strong>Dashboard Studio</strong>,
              memeriksa status database cloud, lalu menyalin ulang link WhatsApp
              terbaru.
            </span>
          </div>
          <Link
            href="/"
            className="mt-1 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-jakarta font-bold text-xs uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </main>
      <GiantFooter studioSlug={studioSlug || 'zeevisual'} />
    </div>
  );
}
