'use client';

import React from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  Calendar,
  FolderOpen,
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
      className="relative w-full pt-28 pb-12 px-6 md:px-10 flex flex-col gap-12 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-5 animate-fade-up">
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 overflow-hidden rounded-lg border bg-[#070B14] shrink-0 flex items-center justify-center"
              style={{ borderColor: accent.border }}
            >
              {profile.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt={profile.display_name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span
                  className="font-jakarta font-semibold text-2xl uppercase"
                  style={{ color: accent.primary }}
                >
                  {profile.display_name.slice(0, 1)}
                </span>
              )}
            </div>

            <div className="min-w-0 flex flex-col gap-0.5">
              <span className="font-mono text-xs text-slate-400">
                Studio · {profile.location || 'Indonesia'}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="font-jakarta text-sm text-slate-200">
                  {profile.handle}
                </span>
                {profile.verified_badge && (
                  <BadgeCheck
                    className="w-4 h-4 shrink-0"
                    strokeWidth={1.5}
                    style={{ color: accent.primary }}
                  />
                )}
              </div>
            </div>
          </div>

          <h1 className="font-jakarta font-semibold text-4xl sm:text-6xl text-white tracking-[-0.03em] leading-[1.04]">
            {profile.display_name}
            <span className="block font-normal text-slate-400 text-lg sm:text-2xl tracking-[-0.01em] mt-2">
              Portofolio dan booking sesi foto
            </span>
          </h1>

          <div
            className="w-12 h-0.5"
            style={{ backgroundColor: accent.primary }}
          />

          <p className="font-jakarta text-base text-slate-300 max-w-lg leading-relaxed">
            {profile.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenBooking}
              className={`btn-futuristic h-11 px-5 rounded-lg font-jakarta font-medium text-sm inline-flex items-center gap-2 whitespace-nowrap ${accent.solidBtn}`}
            >
              <Calendar className="w-4 h-4" strokeWidth={1.5} />
              <span>Cek tanggal &amp; booking</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <a
              href="#karya"
              className="btn-futuristic h-11 px-5 rounded-lg glass-panel text-slate-100 hover:text-white font-jakarta font-medium text-sm inline-flex items-center gap-2 whitespace-nowrap"
            >
              <FolderOpen className="w-4 h-4 text-slate-400" strokeWidth={1.5} />
              <span>Lihat karya ({profile.portfolio.length})</span>
            </a>
          </div>
        </div>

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
