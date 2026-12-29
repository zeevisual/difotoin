'use client';

import React from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  Calendar,
  FolderOpen,
  Sparkles,
} from 'lucide-react';
import {
  BIO_ACCENT_STYLES,
  BioPortfolioItem,
  StudioBioProfile,
} from '@/types/studio-bio';
import BioFloatingDeck from '@/components/bio/BioFloatingDeck';
import BioQuickModules from '@/components/bio/BioQuickModules';

interface BioPublicHeroProps {
  profile: StudioBioProfile;
  onOpenBooking: () => void;
  onOpenLightbox: (items: BioPortfolioItem[], idx: number) => void;
}

export default function BioPublicHero({
  profile,
  onOpenBooking,
  onOpenLightbox,
}: BioPublicHeroProps) {
  const accent = BIO_ACCENT_STYLES[profile.accent_theme] || BIO_ACCENT_STYLES.cyan;

  return (
    <section
      id="top"
      className="relative w-full pt-24 pb-12 px-4 md:px-10 flex flex-col gap-12 max-w-7xl mx-auto"
    >
      {/* Split Cosmic Hero matching Bukafoto homepage DNA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-5 animate-fade-up">
          {/* Studio Identity Chip */}
          <div className="flex items-center gap-3.5">
            <div
              className="w-14 h-14 sm:w-16 sm:h-16 overflow-hidden border bg-[#070B14] shrink-0 flex items-center justify-center"
              style={{
                borderColor: accent.primary,
                boxShadow: `0 0 22px ${accent.glow}`,
              }}
            >
              {profile.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt={profile.display_name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span
                  className="font-jakarta font-extrabold text-2xl uppercase"
                  style={{ color: accent.primary }}
                >
                  {profile.display_name.slice(0, 1)}
                </span>
              )}
            </div>

            <div className="min-w-0 flex flex-col gap-1">
              <div
                className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em]"
                style={{ color: accent.text }}
              >
                <Sparkles className="w-3 h-3" />
                <span>Studio Resmi • {profile.location || 'Indonesia'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-xs text-slate-300">
                  {profile.handle}
                </span>
                {profile.verified_badge && (
                  <BadgeCheck className="w-4 h-4 shrink-0" style={{ color: accent.primary }} />
                )}
              </div>
            </div>
          </div>

          {/* Bold Architectural Display Title */}
          <h1 className="font-jakarta font-extrabold text-4xl sm:text-6xl md:text-7xl text-white uppercase tracking-[0.05em] leading-[1.0]">
            {profile.display_name}
            <span className="block font-light text-slate-300 text-lg sm:text-2xl tracking-[0.2em] mt-2.5">
              PORTOFOLIO &amp; BOOKING
            </span>
          </h1>

          {/* Signature Glowing Bar */}
          <div
            className="w-20 h-1"
            style={{
              backgroundColor: accent.primary,
              boxShadow: `0 0 14px ${accent.primary}`,
            }}
          />

          <p className="font-jakarta text-sm md:text-base text-slate-300 max-w-xl leading-relaxed">
            {profile.tagline}
          </p>

          {/* Primary Sharp CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenBooking}
              className={`btn-futuristic min-h-[48px] px-6 font-jakarta font-extrabold text-xs uppercase tracking-[0.16em] inline-flex items-center gap-2 hover:-translate-y-0.5 ${accent.solidBtn}`}
              style={{ boxShadow: `0 0 26px ${accent.glow}` }}
            >
              <Calendar className="w-4 h-4" />
              <span>Cek Tanggal &amp; Booking</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="#karya"
              className="btn-futuristic min-h-[48px] px-6 glass-panel border text-white font-jakarta font-semibold text-xs uppercase tracking-[0.16em] inline-flex items-center gap-2 hover:bg-white/10"
              style={{ borderColor: accent.border }}
            >
              <FolderOpen className="w-4 h-4" style={{ color: accent.primary }} />
              <span>Jelajahi Karya ({profile.portfolio.length})</span>
            </a>
          </div>
        </div>

        {/* Right: Signature 3D Floating Portfolio Deck */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <BioFloatingDeck
            items={profile.portfolio}
            accentTheme={profile.accent_theme}
            onOpenLightbox={onOpenLightbox}
          />
        </div>
      </div>

      <BioQuickModules profile={profile} />
    </section>
  );
}
