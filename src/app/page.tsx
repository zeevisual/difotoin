import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  CheckCircle2,
  FolderOpen,
  KeyRound,
  Lock,
  MessageCircle,
} from 'lucide-react';
import BukafotoLogoMark from '@/components/BukafotoLogoMark';
import GiantFooter from '@/components/GiantFooter';
import PricingSection from '@/components/PricingSection';
import ClientGuidePlayer from '@/components/guide/ClientGuidePlayer';
import HeroFloatingAlbum from '@/components/HeroFloatingAlbum';

const QUICK_MODULES = [
  {
    index: '01',
    title: 'Dashboard studio',
    desc: 'Panel fotografer untuk membuat galeri, menyalin filter Lightroom, dan mengelola lisensi.',
    href: '/studio/dashboard',
    cta: 'Buka panel',
    cursor: 'OPEN',
    icon: FolderOpen,
  },
  {
    index: '02',
    title: 'Pilih foto klien',
    desc: 'Ruang seleksi portrait dan landscape tanpa terpotong, dengan kirim daftar file otomatis ke WA.',
    href: '/zeevisual/aida-fitri-harahab',
    cta: 'Buka proofing',
    cursor: 'PROOFING',
    icon: CheckCircle2,
  },
  {
    index: '03',
    title: 'Album mode pemilik',
    desc: 'Kontrol pemilik album: ganti sampul, atur PIN 4 digit, dan sembunyikan foto privat.',
    href: '/aida-fitri-harahab?t=mhttesqg7rjx',
    cta: 'Mode pemilik',
    cursor: 'ALBUM',
    icon: KeyRound,
  },
  {
    index: '04',
    title: 'Album mode tamu',
    desc: 'Galeri digital bersih dengan pratinjau 3D, proteksi PIN 4 digit, layar penuh, dan unduh HD.',
    href: '/aida-fitri-harahab',
    cta: 'Mode tamu',
    cursor: 'ALBUM',
    icon: Lock,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-transparent text-slate-100">
      <section className="relative w-full min-h-[84vh] flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-r from-[#02050A]/55 via-transparent to-transparent" />

        {/* Calm Single-Line Header */}
        <header className="relative z-20 w-full glass-header">
          <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-6">
            <Link href="/" className="flex items-center gap-3 shrink-0 whitespace-nowrap">
              <BukafotoLogoMark className="w-7 h-7" />
              <span className="font-jakarta font-semibold text-base tracking-[-0.01em] text-white">
                Bukafoto
              </span>
              <span className="hidden sm:inline-block font-mono text-xs text-slate-500 border-l border-white/10 pl-3">
                Zeevisual
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-6 text-sm font-jakarta text-slate-400">
              <a href="#pricing" className="hover:text-white transition-colors whitespace-nowrap">
                Pricelist
              </a>
              <Link href="/studio/demo" className="hover:text-white transition-colors whitespace-nowrap">
                Demo
              </Link>
              <Link href="/panduan" className="hover:text-white transition-colors whitespace-nowrap">
                Panduan
              </Link>
              <Link href="/zeevisual/aida-fitri-harahab" className="hover:text-white transition-colors whitespace-nowrap">
                Proofing
              </Link>
              <Link href="/aida-fitri-harahab?t=mhttesqg7rjx" className="hover:text-white transition-colors whitespace-nowrap">
                Album
              </Link>
            </nav>

            <div className="flex items-center gap-4 shrink-0">
              <Link
                href="/studio/demo"
                data-cursor="DEMO"
                className="hidden sm:inline-flex items-center text-sm font-jakarta text-slate-300 hover:text-white transition-colors whitespace-nowrap"
              >
                Coba demo
              </Link>
              <Link
                href="/studio/dashboard"
                data-cursor="STUDIO"
                className="btn-futuristic inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-jakarta font-medium text-sm whitespace-nowrap"
              >
                <KeyRound className="w-4 h-4" strokeWidth={1.5} />
                <span>Login studio</span>
              </Link>
            </div>
          </div>
        </header>

        {/* Split Hero — Calm Space Left, Real 3D Portfolio Right */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-10 py-14 md:py-20 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="max-w-2xl flex flex-col gap-5 animate-fade-up">
            <h1 className="font-jakarta font-semibold text-4xl sm:text-5xl xl:text-[54px] text-white tracking-[-0.03em] leading-[1.06]">
              Album digital dan pilih foto klien langsung dari Google Drive
            </h1>

            <div className="w-12 h-0.5 bg-cyan-400" />

            <p className="font-jakarta text-base text-slate-300 max-w-lg leading-relaxed">
              Foto portrait dan landscape tampil utuh tanpa terpotong. Bagikan
              galeri ke keluarga, lalu terima daftar file pilihan klien tersusun
              rapi di WhatsApp.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/studio/dashboard"
                data-cursor="LOGIN"
                className="btn-futuristic inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-jakarta font-medium text-sm whitespace-nowrap"
              >
                <span>Buka dashboard studio</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>

              <Link
                href="/studio/demo"
                data-cursor="DEMO"
                className="btn-futuristic inline-flex items-center gap-2 h-11 px-5 rounded-lg glass-panel text-slate-100 hover:text-white font-jakarta font-medium text-sm whitespace-nowrap"
              >
                <FolderOpen className="w-4 h-4 text-slate-400" strokeWidth={1.5} />
                <span>Coba pakai Google Drive</span>
              </Link>
            </div>
          </div>

          <div className="w-full lg:w-auto flex justify-center lg:justify-end shrink-0">
            <HeroFloatingAlbum />
          </div>
        </div>

        {/* Clean 3-Column Feature Strip */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-10 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-6">
            <div className="glass-panel rounded-xl p-5 flex flex-col gap-2">
              <span className="font-mono text-xs text-cyan-300 tabular-nums">
                01 · Sinkronisasi Drive
              </span>
              <p className="text-sm text-slate-300 leading-relaxed">
                Tempel link folder Google Drive klien. Foto portrait dan
                landscape langsung tampil utuh tanpa terpotong.
              </p>
            </div>
            <div className="glass-panel rounded-xl p-5 flex flex-col gap-2">
              <span className="font-mono text-xs text-cyan-300 tabular-nums">
                02 · Daftar file ke WhatsApp
              </span>
              <p className="text-sm text-slate-300 leading-relaxed">
                Saat klien selesai memilih, nama file otomatis terurut rapi dan
                siap dikirim ke WhatsApp fotografer.
              </p>
            </div>
            <div className="glass-panel rounded-xl p-5 flex flex-col gap-2">
              <span className="font-mono text-xs text-cyan-300 tabular-nums">
                03 · Demo dan lisensi studio
              </span>
              <p className="text-sm text-slate-300 leading-relaxed">
                Tes gratis dengan Google Drive sendiri. Aktivasi langganan lewat
                WhatsApp admin{' '}
                <a
                  href="https://wa.me/6289614114644?text=Halo%20Admin%20Zeevisual%2C%20saya%20ingin%20berlangganan%20Studio%20Bukafoto."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-300 hover:underline font-medium tabular-nums"
                >
                  089614114644
                </a>
                .
              </p>
            </div>
          </div>

          <div className="w-full h-px bg-white/[0.08] relative">
            <div className="w-1/3 h-px bg-cyan-400" />
          </div>
        </div>
      </section>

      <main className="flex-1 w-full px-6 md:px-10 py-16">
        <div className="max-w-7xl mx-auto flex flex-col gap-16">
          {/* Quick Modules */}
          <section className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs text-slate-400">
                Modul ekosistem
              </span>
              <h2 className="font-jakarta font-semibold text-2xl md:text-3xl text-white tracking-[-0.02em]">
                Akses cepat Bukafoto
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {QUICK_MODULES.map((mod) => {
                const Icon = mod.icon;
                return (
                  <Link
                    key={mod.index}
                    href={mod.href}
                    data-cursor={mod.cursor}
                    className="group glass-panel rounded-xl flex flex-col justify-between p-6 gap-6"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-slate-400 tabular-nums">
                          {mod.index}
                        </span>
                        <Icon className="w-4 h-4 text-slate-400 group-hover:text-cyan-300 transition-colors" strokeWidth={1.5} />
                      </div>
                      <h3 className="font-jakarta font-medium text-base text-white">
                        {mod.title}
                      </h3>
                      <p className="font-jakarta text-xs text-slate-400 leading-relaxed">
                        {mod.desc}
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 font-jakarta font-medium text-xs text-cyan-300">
                      <span>{mod.cta}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Demo & Subscription Banner */}
          <section className="glass-panel rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-mono text-xs text-cyan-300">
                Mode demo fotografer
              </span>
              <h3 className="font-jakarta font-semibold text-xl md:text-2xl text-white tracking-[-0.02em]">
                Tes dengan foto jepretan sendiri sebelum berlangganan
              </h3>
              <p className="font-jakarta text-sm text-slate-300 leading-relaxed">
                Tempel link folder Google Drive di halaman demo untuk melihat
                tampilan pilih foto dan album digital 3D secara langsung.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto shrink-0">
              <Link
                href="/studio/demo"
                data-cursor="DEMO"
                className="btn-futuristic h-11 px-5 rounded-lg bg-white/[0.08] hover:bg-white/[0.14] text-white border border-white/10 font-jakarta font-medium text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <FolderOpen className="w-4 h-4 text-slate-300" strokeWidth={1.5} />
                <span>Coba mode demo</span>
              </Link>
              <a
                href="https://wa.me/6289614114644?text=Halo%20Admin%20Zeevisual%2C%20saya%20ingin%20berlangganan%20Studio%20Bukafoto."
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="WHATSAPP"
                className="btn-futuristic h-11 px-5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-jakarta font-medium text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                <span>Chat WA admin</span>
              </a>
            </div>
          </section>

          {/* Interactive Animated Client Guide Preview */}
          <section className="glass-panel rounded-xl p-6 flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <span className="font-mono text-xs text-slate-400">
                  Panduan klien
                </span>
                <h2 className="font-jakarta font-semibold text-xl md:text-2xl text-white tracking-[-0.02em] mt-1">
                  Cara memilih foto dan mengatur album digital
                </h2>
              </div>
              <Link
                href="/panduan"
                className="inline-flex items-center gap-1.5 font-jakarta font-medium text-sm text-cyan-300 hover:text-cyan-200 whitespace-nowrap shrink-0"
              >
                <span>Buka halaman panduan</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
            <ClientGuidePlayer defaultTrack="proofing" compact />
          </section>

          <PricingSection />
        </div>
      </main>

      <GiantFooter />
    </div>
  );
}
