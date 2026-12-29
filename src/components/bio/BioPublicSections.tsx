'use client';

import React from 'react';
import Link from 'next/link';
import {
  Calendar,
  Camera,
  CheckCircle2,
  MessageCircle,
  Quote,
  Sparkles,
} from 'lucide-react';
import { BIO_ACCENT_STYLES, StudioBioProfile } from '@/types/studio-bio';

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
  const accent = BIO_ACCENT_STYLES[profile.accent_theme] || BIO_ACCENT_STYLES.gold;

  return (
    <>
      {/* Glassmorphic Pricelist / Packages */}
      {profile.packages.length > 0 && (
        <section
          id="paket"
          className="w-full max-w-6xl mx-auto px-5 md:px-10 py-16 border-t border-white/10 scroll-mt-20"
        >
          <div className="flex flex-col items-center text-center gap-2 mb-12">
            <span
              className="font-mono text-[10px] uppercase tracking-[0.26em]"
              style={{ color: accent.text }}
            >
              PRICELIST &amp; PAKET
            </span>
            <h2 className="font-fraunces font-semibold text-3xl sm:text-5xl text-white">
              Pilihan Paket Foto
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {profile.packages.map((pkg) => (
              <div
                key={pkg.id}
                className="rounded-2xl bg-white/[0.03] backdrop-blur-xl p-6 flex flex-col justify-between gap-6 border transition-transform hover:-translate-y-1"
                style={{
                  borderColor: pkg.isPopular
                    ? accent.primary
                    : 'rgba(255,255,255,0.12)',
                }}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full border"
                      style={{
                        color: accent.text,
                        borderColor: accent.border,
                        background: accent.softBg,
                      }}
                    >
                      {pkg.badge || pkg.duration || 'Paket'}
                    </span>
                    {pkg.isPopular && (
                      <Sparkles className="w-4 h-4" style={{ color: accent.primary }} />
                    )}
                  </div>
                  <div>
                    <h3 className="font-fraunces font-semibold text-2xl text-white">
                      {pkg.name}
                    </h3>
                    <p
                      className="font-jakarta font-extrabold text-2xl mt-1"
                      style={{ color: accent.primary }}
                    >
                      {pkg.price}
                    </p>
                  </div>
                  <p className="font-jakarta text-xs text-slate-300 leading-relaxed">
                    {pkg.description}
                  </p>
                  <ul className="flex flex-col gap-2 pt-2 border-t border-white/10">
                    {pkg.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 font-jakarta text-xs text-slate-200"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 shrink-0 mt-0.5"
                          style={{ color: accent.primary }}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenBooking(`${pkg.name} (${pkg.price})`)}
                  className={`w-full min-h-[44px] rounded-xl font-jakarta font-bold text-xs uppercase tracking-[0.14em] ${
                    pkg.isPopular
                      ? accent.solidBtn
                      : 'bg-white/10 hover:bg-white/20 text-white border border-white/15'
                  }`}
                >
                  Pilih Paket Ini
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* About + Testimonials */}
      <section
        id="tentang"
        className="w-full max-w-6xl mx-auto px-5 md:px-10 py-16 border-t border-white/10 scroll-mt-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="md:col-span-5">
            <div className="aspect-[4/5] w-[82%] mx-auto md:w-full overflow-hidden border border-white/15 bg-[#0B101A]">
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
          <div className="md:col-span-7 flex flex-col gap-4">
            <span
              className="font-mono text-[10px] uppercase tracking-[0.26em]"
              style={{ color: accent.text }}
            >
              TENTANG STUDIO
            </span>
            <h2 className="font-fraunces font-semibold text-3xl sm:text-5xl text-white leading-tight">
              {profile.about_title}
            </h2>
            <p className="font-jakarta text-sm sm:text-base text-slate-300 leading-relaxed whitespace-pre-line">
              {profile.about_text}
            </p>
            <Link
              href="/panduan"
              className="mt-2 self-start inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/15 font-jakarta text-xs font-semibold text-slate-200"
            >
              <Camera className="w-3.5 h-3.5" style={{ color: accent.primary }} />
              <span>Cara Pilih Foto di Galeri Online Bukafoto</span>
            </Link>
          </div>
        </div>

        {profile.testimonials.length > 0 && (
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-5">
            {profile.testimonials.map((t) => (
              <div
                key={t.id}
                className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 flex flex-col gap-3"
              >
                <Quote className="w-5 h-5" style={{ color: accent.primary }} />
                <p className="font-jakarta text-sm text-slate-200 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                  <strong className="text-white font-jakarta">{t.clientName}</strong>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {t.sessionLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Final Booking CTA */}
      <section
        id="booking"
        className="w-full max-w-4xl mx-auto px-5 md:px-10 py-20 border-t border-white/10 text-center flex flex-col items-center gap-5"
      >
        <div className="w-10 h-px" style={{ background: accent.primary }} />
        <span
          className="font-mono text-[10px] uppercase tracking-[0.28em]"
          style={{ color: accent.text }}
        >
          BOOKING &amp; KONSULTASI
        </span>
        <h2 className="font-fraunces font-semibold text-3xl sm:text-5xl text-white">
          Ceritakan hari bahagiamu.
        </h2>
        <p className="font-jakarta text-sm text-slate-300 max-w-lg leading-relaxed">
          Pilih tanggal, lokasi, dan paket yang kamu inginkan. Kami cek
          ketersediaan jadwal secepatnya via WhatsApp.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className={`min-h-[48px] px-7 rounded-full font-jakarta font-extrabold text-xs uppercase tracking-[0.14em] inline-flex items-center gap-2 ${accent.solidBtn}`}
          >
            <Calendar className="w-4 h-4" />
            <span>Cek Tanggal &amp; Booking</span>
          </button>
          <a
            href={directWaUrl}
            target={cleanWa ? '_blank' : undefined}
            rel={cleanWa ? 'noopener noreferrer' : undefined}
            className="min-h-[48px] px-6 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/20 font-jakarta font-semibold text-xs text-white inline-flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" style={{ color: accent.primary }} />
            <span>Chat WhatsApp</span>
          </a>
        </div>
      </section>
    </>
  );
}
