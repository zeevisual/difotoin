import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, BookOpen } from 'lucide-react';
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
          <Link href="/" className="flex items-center gap-2.5 whitespace-nowrap">
            <BukafotoLogoMark className="w-7 h-7" />
            <span className="font-jakarta font-semibold text-base tracking-[-0.01em] text-white">
              Bukafoto
            </span>
          </Link>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="btn-futuristic inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-jakarta font-medium text-slate-200 whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4 text-slate-400" strokeWidth={1.5} />
              <span>Beranda</span>
            </Link>
            <Link
              href="/zeevisual/aida-fitri-harahab"
              className="btn-futuristic hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-xs font-jakarta font-medium text-slate-950 whitespace-nowrap"
            >
              <span>Coba galeri demo</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-10 pt-10 md:pt-14 pb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-cyan-300 font-mono text-xs">
              <BookOpen className="w-4 h-4" strokeWidth={1.5} />
              <span>Panduan penggunaan klien</span>
            </div>
            <h1 className="font-jakarta font-semibold text-2xl sm:text-4xl text-white tracking-[-0.02em] leading-tight">
              Cara pilih foto dan atur album digital dalam 1 menit
            </h1>
            <p className="font-jakarta text-sm text-slate-300 leading-relaxed">
              Ikuti simulasi animasi di bawah ini untuk memilih foto favorit dari
              Google Drive, menambahkan catatan revisi, hingga mengatur sampul
              dan PIN album tamu 3D.
            </p>
          </div>

          <div className="shrink-0">
            <CopyGuideLinkButton />
          </div>
        </div>

        <section className="glass-panel rounded-xl p-5 sm:p-7">
          <ClientGuidePlayer defaultTrack="proofing" />
        </section>

        <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/zeevisual/aida-fitri-harahab"
            className="group glass-panel rounded-xl p-5 flex items-center justify-between gap-4"
          >
            <div>
              <span className="font-mono text-xs text-cyan-300">
                01 · Simulasi proofing
              </span>
              <h2 className="font-jakarta font-medium text-base text-white mt-1">
                Coba pilih foto di galeri demo
              </h2>
              <p className="font-jakarta text-xs text-slate-400 mt-1">
                Praktikkan langsung tap hati, catatan revisi, dan tombol kirim WA.
              </p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-300 shrink-0 transition-colors" strokeWidth={1.5} />
          </Link>

          <Link
            href="/aida-fitri-harahab?t=mhttesqg7rjx"
            className="group glass-panel rounded-xl p-5 flex items-center justify-between gap-4"
          >
            <div>
              <span className="font-mono text-xs text-cyan-300">
                02 · Simulasi album 3D
              </span>
              <h2 className="font-jakarta font-medium text-base text-white mt-1">
                Coba mode pemilik album digital
              </h2>
              <p className="font-jakarta text-xs text-slate-400 mt-1">
                Tes geser posisi sampul, kurasi foto tamu, dan kunci PIN 4 digit.
              </p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-300 shrink-0 transition-colors" strokeWidth={1.5} />
          </Link>
        </section>
      </main>

      <GiantFooter />
    </div>
  );
}
