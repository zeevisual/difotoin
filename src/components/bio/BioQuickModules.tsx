'use client';

import React from 'react';
import {
  ArrowUpRight,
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

interface BioQuickModulesProps {
  profile: StudioBioProfile;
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

export default function BioQuickModules({ profile }: BioQuickModulesProps) {
  const accent = BIO_ACCENT_STYLES[profile.accent_theme] || BIO_ACCENT_STYLES.cyan;
  const moduleCount =
    1 +
    (profile.packages.length > 0 ? 1 : 0) +
    (profile.instagram_url ? 1 : 0) +
    profile.custom_links.length;
  const gridColsClass =
    moduleCount <= 1
      ? 'sm:grid-cols-1'
      : moduleCount === 2
        ? 'sm:grid-cols-2'
        : moduleCount === 3
          ? 'sm:grid-cols-2 lg:grid-cols-3'
          : 'sm:grid-cols-2 lg:grid-cols-4';

  return (
    <div className="flex flex-col gap-5">
      {profile.stats.length > 0 && (
        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          {profile.stats.slice(0, 3).map((st, idx) => (
            <div key={idx} className="glass-panel p-4 sm:p-5 flex flex-col gap-1">
              <span
                className="font-mono text-[10px] uppercase tracking-widest truncate"
                style={{ color: accent.text }}
              >
                {String(idx + 1).padStart(2, '0')} // {st.label}
              </span>
              <span className="font-jakarta font-extrabold text-xl sm:text-3xl text-white tracking-tight">
                {st.value}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className={`grid grid-cols-1 ${gridColsClass} gap-3.5`}>
        <a
          href="#karya"
          className="group glass-panel p-4 flex items-center justify-between gap-3 hover:-translate-y-0.5"
        >
          <div className="min-w-0">
            <span className="block font-mono text-[10px]" style={{ color: accent.text }}>
              01 / GALERI
            </span>
            <span className="block font-jakarta font-bold text-xs sm:text-sm text-white truncate">
              Portofolio ({profile.portfolio.length})
            </span>
          </div>
          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white shrink-0" />
        </a>

        {profile.packages.length > 0 && (
          <a
            href="#paket"
            className="group glass-panel p-4 flex items-center justify-between gap-3 hover:-translate-y-0.5"
          >
            <div className="min-w-0">
              <span className="block font-mono text-[10px]" style={{ color: accent.text }}>
                02 / PAKET
              </span>
              <span className="block font-jakarta font-bold text-xs sm:text-sm text-white truncate">
                Pricelist Foto
              </span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white shrink-0" />
          </a>
        )}

        {profile.instagram_url && (
          <a
            href={profile.instagram_url}
            target="_blank"
            rel="noopener noreferrer"
            className="group glass-panel p-4 flex items-center justify-between gap-3 hover:-translate-y-0.5"
          >
            <div className="min-w-0 flex items-center gap-2.5">
              <Instagram className="w-4 h-4 shrink-0" style={{ color: accent.primary }} />
              <div className="min-w-0">
                <span className="block font-mono text-[10px]" style={{ color: accent.text }}>
                  SOSIAL
                </span>
                <span className="block font-jakarta font-bold text-xs sm:text-sm text-white truncate">
                  Instagram
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white shrink-0" />
          </a>
        )}

        {profile.custom_links.map((lnk) => (
          <a
            key={lnk.id}
            href={lnk.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group glass-panel p-4 flex items-center justify-between gap-3 hover:-translate-y-0.5"
          >
            <div className="min-w-0 flex items-center gap-2.5">
              <span style={{ color: accent.primary }}>{renderCustomIcon(lnk.icon)}</span>
              <span className="font-jakarta font-bold text-xs sm:text-sm text-white truncate">
                {lnk.label}
              </span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white shrink-0" />
          </a>
        ))}
      </div>

      <div className="w-full h-px bg-white/15 relative overflow-hidden">
        <div
          className="w-1/3 h-0.5"
          style={{
            backgroundColor: accent.primary,
            boxShadow: `0 0 8px ${accent.primary}`,
          }}
        />
      </div>
    </div>
  );
}
