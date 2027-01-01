'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Calendar,
  Camera,
  MessageCircle,
  Quote,
} from 'lucide-react';
import { BIO_ACCENT_STYLES, StudioBioProfile } from '@/types/studio-bio';
import BioPublicPricelist from '@/components/bio/BioPublicPricelist';

interface BioPublicSectionsProps {
  profile: StudioBioProfile;
  directWaUrl: string;
  cleanWa: string;
  onOpenBooking: (pkgLabel?: string) => void;
}

export default function BioPublicSections({
  profile,
  directWaUrl,
  cleanWa,
  onOpenBooking,
}: BioPublicSectionsProps) {
  const accent = BIO_ACCENT_STYLES[profile.accent_theme] || BIO_ACCENT_STYLES.cyan;

  return (
    <>
      <BioPublicPricelist
        packages={profile.packages}
        accentTheme={profile.accent_theme}
        onOpenBooking={onOpenBooking}
      />

      <section
        id="tentang"
        className="w-full max-w-7xl mx-auto px-6 md:px-10 py-16 border-t border-white/[0.08] scroll-mt-20"
      >
        <div className="glass-panel rounded-xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4">
            <div className="aspect-[3/4] w-full max-w-[300px] mx-auto overflow-hidden rounded-lg border border-white/10 bg-[#060A13]">
              <img
                src={
                  profile.portfolio[0]?.imageUrl ||
                  profile.cover_url ||
                  '/hero-album/model-2.jpg'
                }
                alt={profile.display_name}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
          <div className="md:col-span-8 flex flex-col gap-4">
            <span className="font-mono text-xs tabular-nums" style={{ color: accent.text }}>
              03 · Tentang studio
            </span>
            <h2 className="font-jakarta font-semibold text-2xl sm:text-3xl text-white tracking-[-0.02em] leading-tight">
              {profile.about_title}
            </h2>
            <p className="font-jakarta text-sm md:text-base text-slate-300 leading-relaxed whitespace-pre-line">
              {profile.about_text}
            </p>
            <Link
              href="/panduan"
              className="mt-2 self-start inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 font-jakarta text-xs font-medium text-slate-200 transition-colors"
            >
              <Camera className="w-4 h-4 text-slate-400" strokeWidth={1.5} />
              <span>Cara pilih foto di galeri Bukafoto</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        {profile.testimonials.length > 0 && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {profile.testimonials.map((t) => (
              <div key={t.id} className="glass-panel rounded-xl p-6 flex flex-col gap-3">
                <Quote className="w-4 h-4 text-slate-500" strokeWidth={1.5} />
                <p className="font-jakarta text-sm text-slate-200 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs">
                  <span className="text-white font-jakarta font-medium">
                    {t.clientName}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {t.sessionLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section
        id="booking"
        className="w-full max-w-7xl mx-auto px-6 md:px-10 py-16"
      >
        <div
          className="glass-panel rounded-xl p-8 md:p-10 border flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          style={{ borderColor: accent.border }}
        >
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-xs tabular-nums" style={{ color: accent.text }}>
              04 · Booking &amp; konsultasi
            </span>
            <h2 className="font-jakarta font-semibold text-2xl sm:text-3xl text-white tracking-[-0.02em]">
              Cek jadwal sesi foto
            </h2>
            <p className="font-jakarta text-sm text-slate-300 leading-relaxed">
              Pilih tanggal, lokasi, dan paket yang diinginkan. Pesan booking
              langsung tersusun rapi ke WhatsApp {profile.display_name}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className={`btn-futuristic h-11 px-5 rounded-lg font-jakarta font-medium text-sm inline-flex items-center gap-2 whitespace-nowrap ${accent.solidBtn}`}
            >
              <Calendar className="w-4 h-4" strokeWidth={1.5} />
              <span>Cek tanggal &amp; booking</span>
            </button>
            <a
              href={directWaUrl}
              target={cleanWa ? '_blank' : undefined}
              rel={cleanWa ? 'noopener noreferrer' : undefined}
              className="btn-futuristic h-11 px-5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 font-jakarta font-medium text-sm text-white inline-flex items-center gap-2 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-slate-300" strokeWidth={1.5} />
              <span>Chat WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
