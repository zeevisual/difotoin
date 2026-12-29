'use client';

import React from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  BadgeCheck,
  Calendar,
  Camera,
  Globe,
  Instagram,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import {
  BIO_ACCENT_STYLES,
  BioCustomLink,
  StudioBioProfile,
} from '@/types/studio-bio';

interface BioPublicHeroProps {
  profile: StudioBioProfile;
  onOpenBooking: () => void;
}

function renderCustomIcon(icon: BioCustomLink['icon']) {
  switch (icon) {
    case 'instagram':
      return <Instagram className="w-4 h-4 shrink-0" />;
    case 'map':
      return <MapPin className="w-4 h-4 shrink-0" />;
    case 'calendar':
      return <Calendar className="w-4 h-4 shrink-0" />;
    case 'camera':
      return <Camera className="w-4 h-4 shrink-0" />;
    case 'whatsapp':
      return <MessageCircle className="w-4 h-4 shrink-0" />;
    default:
      return <Globe className="w-4 h-4 shrink-0" />;
  }
}

export default function BioPublicHero({
  profile,
  onOpenBooking,
}: BioPublicHeroProps) {
  const accent = BIO_ACCENT_STYLES[profile.accent_theme] || BIO_ACCENT_STYLES.gold;

  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full flex flex-col justify-end pt-24 pb-12 px-5 md:px-10 overflow-hidden"
    >
      <img
        src={profile.cover_url || '/hero-album/model-1.jpg'}
        alt={profile.display_name}
        className="absolute inset-0 w-full h-full object-cover object-[50%_30%] scale-[1.02]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#05070B]/70 via-[#05070B]/45 to-[#05070B]" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 20% 80%, ${accent.glow}, transparent 55%)`,
        }}
      />

      <div className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 shrink-0 bg-[#0B101A] flex items-center justify-center shadow-2xl"
              style={{ borderColor: accent.primary }}
            >
              {profile.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt={profile.display_name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span
                  className="font-fraunces font-bold text-2xl sm:text-3xl"
                  style={{ color: accent.primary }}
                >
                  {profile.display_name.slice(0, 1).toUpperCase()}
                </span>
              )}
            </div>
            <div className="min-w-0">
              <span
                className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em]"
                style={{ color: accent.text }}
              >
                <MapPin className="w-3 h-3" />
                {profile.location || 'Indonesia'}
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="font-jakarta text-xs text-slate-300">
                  {profile.handle}
                </span>
                {profile.verified_badge && (
                  <BadgeCheck
                    className="w-4 h-4 shrink-0"
                    style={{ color: accent.primary }}
                  />
                )}
              </div>
            </div>
          </div>

          <h1 className="font-fraunces font-semibold text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-[0.98]">
            {profile.display_name}
          </h1>
          <p className="font-jakarta text-sm sm:text-base text-slate-200 max-w-xl leading-relaxed">
            {profile.tagline}
          </p>
          {profile.stats.length > 0 && (
            <div className="flex flex-wrap items-center gap-6 pt-2">
              {profile.stats.slice(0, 3).map((st, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="font-fraunces font-semibold text-xl sm:text-2xl text-white">
                    {st.value}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                    {st.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 bg-[#090D16]/75 backdrop-blur-2xl border border-white/15 rounded-2xl p-4 sm:p-5 flex flex-col gap-2.5 shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
          <a
            href="#karya"
            className={`min-h-[48px] px-4 rounded-xl font-jakarta font-extrabold text-xs uppercase tracking-[0.14em] flex items-center justify-between transition-all ${accent.solidBtn}`}
          >
            <span>Lihat Portofolio ({profile.portfolio.length} Karya)</span>
            <ArrowDown className="w-4 h-4" />
          </a>
          {profile.packages.length > 0 && (
            <a
              href="#paket"
              className="min-h-[46px] px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 font-jakarta font-semibold text-xs text-white flex items-center justify-between transition-colors"
            >
              <span>Pricelist &amp; Paket Foto</span>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </a>
          )}
          <button
            type="button"
            onClick={onOpenBooking}
            className="min-h-[46px] px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 font-jakarta font-semibold text-xs text-white flex items-center justify-between transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4" style={{ color: accent.primary }} />
              Cek Tanggal &amp; Booking
            </span>
            <ArrowUpRight className="w-4 h-4 text-slate-400" />
          </button>
          {profile.instagram_url && (
            <a
              href={profile.instagram_url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 font-jakarta font-medium text-xs text-slate-200 flex items-center justify-between transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <Instagram className="w-4 h-4" style={{ color: accent.primary }} />
                Instagram {profile.handle}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
            </a>
          )}
          {profile.custom_links.map((lnk) => (
            <a
              key={lnk.id}
              href={lnk.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 font-jakarta font-medium text-xs text-slate-200 flex items-center justify-between transition-colors"
            >
              <span className="inline-flex items-center gap-2 truncate">
                {renderCustomIcon(lnk.icon)}
                <span className="truncate">{lnk.label}</span>
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
