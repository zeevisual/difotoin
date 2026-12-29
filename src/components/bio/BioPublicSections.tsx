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

      {/* 03 // Studio Profile + Testimonials */}
      <section
        id="tentang"
        className="w-full max-w-7xl mx-auto px-4 md:px-10 py-14 border-t border-white/10 scroll-mt-20"
      >
        <div className="glass-panel p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4">
            <div className="aspect-[3/4] w-full max-w-[300px] mx-auto overflow-hidden border border-white/15 bg-[#060A13]">
              <img
                src={
                  profile.portfolio[0]?.imageUrl ||
                  profile.cover_url ||
                  '/hero-album/model-2.jpg'
                }
                alt={profile.display_name}
                className="w-full h-full object-cover object-[50%_24%]"
              />
            </div>
          </div>
          <div className="md:col-span-8 flex flex-col gap-4">
            <span
              className="font-mono text-[10px] uppercase tracking-[0.26em]"
              style={{ color: accent.text }}
            >
              03 // TENTANG STUDIO
            </span>
            <h2 className="font-jakarta font-extrabold text-2xl sm:text-4xl text-white uppercase tracking-[0.03em] leading-tight">
              {profile.about_title}
            </h2>
            <p className="font-jakarta text-sm md:text-base text-slate-300 leading-relaxed whitespace-pre-line">
              {profile.about_text}
            </p>
            <Link
              href="/panduan"
              className="mt-2 self-start inline-flex items-center gap-2 px-4 py-2.5 bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 font-jakarta text-xs font-semibold text-slate-200 transition-colors"
            >
              <Camera className="w-3.5 h-3.5" style={{ color: accent.primary }} />
              <span>Cara Pilih Foto di Galeri Bukafoto</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
            </Link>
          </div>
        </div>

        {profile.testimonials.length > 0 && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {profile.testimonials.map((t) => (
              <div
                key={t.id}
                className="glass-panel p-6 flex flex-col gap-3"
              >
                <Quote className="w-5 h-5" style={{ color: accent.primary }} />
                <p className="font-jakarta text-sm text-slate-200 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <strong className="text-white font-jakarta uppercase tracking-wider">
                    {t.clientName}
                  </strong>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {t.sessionLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 04 // Final Glass CTA Banner */}
      <section
        id="booking"
        className="w-full max-w-7xl mx-auto px-4 md:px-10 py-14"
      >
        <div
          className="glass-panel p-8 md:p-12 border flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          style={{ borderColor: accent.border }}
        >
          <div className="flex flex-col gap-2 max-w-2xl">
            <span
              className="font-mono text-[10px] uppercase tracking-[0.26em]"
              style={{ color: accent.text }}
            >
              04 // BOOKING &amp; KONSULTASI
            </span>
            <h2 className="font-jakarta font-extrabold text-2xl sm:text-4xl text-white uppercase tracking-[0.03em]">
              Siap Mengabadikan Momenmu?
            </h2>
            <p className="font-jakarta text-xs sm:text-sm text-slate-300 leading-relaxed">
              Pilih tanggal, lokasi, dan paket yang kamu inginkan. Sistem akan
              menyusun pesan booking rapi langsung ke WhatsApp {profile.display_name}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className={`btn-futuristic min-h-[48px] px-6 font-jakarta font-extrabold text-xs uppercase tracking-[0.14em] inline-flex items-center gap-2 ${accent.solidBtn}`}
              style={{ boxShadow: `0 0 24px ${accent.glow}` }}
            >
              <Calendar className="w-4 h-4" />
              <span>Cek Tanggal &amp; Booking</span>
            </button>
            <a
              href={directWaUrl}
              target={cleanWa ? '_blank' : undefined}
              rel={cleanWa ? 'noopener noreferrer' : undefined}
              className="btn-futuristic min-h-[48px] px-5 bg-white/[0.06] hover:bg-white/[0.14] border border-white/20 font-jakarta font-semibold text-xs uppercase tracking-[0.12em] text-white inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" style={{ color: accent.primary }} />
              <span>Chat WA</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
