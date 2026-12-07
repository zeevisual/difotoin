import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, BookOpen, Sparkles } from 'lucide-react';
import BukafotoLogoMark from '@/components/BukafotoLogoMark';
import GiantFooter from '@/components/GiantFooter';
import ClientGuidePlayer from '@/components/guide/ClientGuidePlayer';
import CopyGuideLinkButton from '@/components/guide/CopyGuideLinkButton';

export const metadata: Metadata = {
  title: 'Panduan Klien — Cara Pilih Foto & Atur Album Digital',
  description:
    'Animasi panduan interaktif penggunaan Bukafoto untuk klien: cara pilih foto favorit, tambah catatan revisi, kirim otomatis ke WA, hingga atur album digital 3D & PIN tamu.',
};

export default function ClientGuidePage() {
  return (
    <div className="min-h-screen flex flex-col bg-transparent text-slate-100">
      <header className="sticky top-0 z-50 w-full glass-header">
        <div className="max-w-7xl mx-auto px-4 md:px-10 h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5">
            <BukafotoLogoMark className="w-7 h-7" />
            <span className="font-jakarta font-extrabold text-sm md:text-base tracking-[0.22em] text-white uppercase">
              BUKAFOTO
            </span>
          </Link>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-jakarta font-semibold text-slate-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-cyan-400" />
              <span>Beranda</span>
            </Link>
            <Link
              href="/zeevisual/aida-fitri-harahab"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 bg-cyan-400/15 hover:bg-cyan-400/25 border border-cyan-400/40 text-xs font-jakarta font-bold text-cyan-200 transition-colors"
            >
              <span>Coba Galeri Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-10 pt-10 md:pt-14 pb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-400/15 border border-cyan-400/35 text-cyan-300 font-mono text-[10px] tracking-[0.22em] uppercase">
              <BookOpen className="w-3.5 h-3.5" />
              <span>PANDUAN PENGGUNAAN KLIEN</span>
            </div>
            <h1 className="font-jakarta font-extrabold text-2xl sm:text-4xl text-white tracking-tight leading-tight">
              Cara Pilih Foto &amp; Atur Album Digital dalam 1 Menit
            </h1>
            <p className="font-jakarta text-xs sm:text-sm text-slate-300 leading-relaxed">
              Ikuti simulasi animasi di bawah ini untuk memilih foto favorit dari
              Google Drive, menambahkan catatan revisi, hingga mengatur sampul
              dan PIN Album Tamu 3D.
            </p>
          </div>

          <div className="shrink-0">
            <CopyGuideLinkButton />
          </div>
        </div>

        <section className="glass-panel border border-cyan-400/25 p-5 sm:p-7">
          <ClientGuidePlayer defaultTrack="proofing" />
        </section>

        <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/zeevisual/aida-fitri-harahab"
            className="group glass-panel p-5 border border-white/10 hover:border-cyan-400/45 transition-all flex items-center justify-between gap-4"
          >
            <div>
              <span className="font-mono text-[10px] text-cyan-300 uppercase tracking-widest">
                SIMULASI LANGSUNG • PROOFING
              </span>
              <h2 className="font-jakarta font-bold text-base text-white mt-1 group-hover:text-cyan-300 transition-colors">
                Coba Pilih Foto di Galeri Demo
              </h2>
              <p className="font-jakarta text-xs text-slate-400 mt-1">
                Praktikkan langsung tap hati, catatan revisi, dan tombol kirim WA.
              </p>
            </div>
            <ArrowUpRight className="w-5 h-5 text-cyan-400 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <Link
            href="/aida-fitri-harahab?t=mhttesqg7rjx"
            className="group glass-panel p-5 border border-white/10 hover:border-cyan-400/45 transition-all flex items-center justify-between gap-4"
          >
            <div>
              <span className="font-mono text-[10px] text-cyan-300 uppercase tracking-widest inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                SIMULASI LANGSUNG • ALBUM 3D
              </span>
              <h2 className="font-jakarta font-bold text-base text-white mt-1 group-hover:text-cyan-300 transition-colors">
                Coba Mode Pemilik Album Digital
              </h2>
              <p className="font-jakarta text-xs text-slate-400 mt-1">
                Tes geser posisi sampul, kurasi foto tamu, dan kunci PIN 4-digit.
              </p>
            </div>
            <ArrowUpRight className="w-5 h-5 text-cyan-400 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </section>
      </main>

      <GiantFooter />
    </div>
  );
}
