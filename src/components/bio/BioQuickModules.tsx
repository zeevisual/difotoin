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
      return <Instagram className="w-4 h-4 shrink-0" strokeWidth={1.5} />;
    case 'map':
      return <MapPin className="w-4 h-4 shrink-0" strokeWidth={1.5} />;
    case 'calendar':
      return <Calendar className="w-4 h-4 shrink-0" strokeWidth={1.5} />;
    case 'camera':
      return <Camera className="w-4 h-4 shrink-0" strokeWidth={1.5} />;
    case 'whatsapp':
      return <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} />;
    default:
      return <Globe className="w-4 h-4 shrink-0" strokeWidth={1.5} />;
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
    <div className="flex flex-col gap-4">
      {profile.stats.length > 0 && (
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {profile.stats.slice(0, 3).map((st, idx) => (
            <div key={idx} className="glass-panel rounded-xl p-4 sm:p-5 flex flex-col gap-1">
              <span className="font-jakarta text-xs text-slate-400 truncate">
                {st.label}
              </span>
              <span className="font-jakarta font-semibold text-xl sm:text-3xl text-white tracking-[-0.02em] tabular-nums">
                {st.value}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className={`grid grid-cols-1 ${gridColsClass} gap-3`}>
        <a
          href="#karya"
          className="group glass-panel rounded-xl p-4 flex items-center justify-between gap-3"
        >
          <div className="min-w-0">
            <span className="block font-mono text-xs text-slate-400 tabular-nums">
              01 · Galeri
            </span>
            <span className="block font-jakarta font-medium text-sm text-white truncate">
              Portofolio ({profile.portfolio.length})
            </span>
          </div>
          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white shrink-0 transition-colors" strokeWidth={1.5} />
        </a>

        {profile.packages.length > 0 && (
          <a
            href="#paket"
            className="group glass-panel rounded-xl p-4 flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <span className="block font-mono text-xs text-slate-400 tabular-nums">
                02 · Paket
              </span>
              <span className="block font-jakarta font-medium text-sm text-white truncate">
                Pricelist foto
              </span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white shrink-0 transition-colors" strokeWidth={1.5} />
          </a>
        )}

        {profile.instagram_url && (
          <a
            href={profile.instagram_url}
            target="_blank"
            rel="noopener noreferrer"
            className="group glass-panel rounded-xl p-4 flex items-center justify-between gap-3"
          >
            <div className="min-w-0 flex items-center gap-2.5">
              <Instagram className="w-4 h-4 text-slate-400 shrink-0" strokeWidth={1.5} />
              <div className="min-w-0">
                <span className="block font-mono text-xs text-slate-400">
                  Sosial
                </span>
                <span className="block font-jakarta font-medium text-sm text-white truncate">
                  Instagram
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white shrink-0 transition-colors" strokeWidth={1.5} />
          </a>
        )}

        {profile.custom_links.map((lnk) => (
          <a
            key={lnk.id}
            href={lnk.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group glass-panel rounded-xl p-4 flex items-center justify-between gap-3"
          >
            <div className="min-w-0 flex items-center gap-2.5 text-slate-400">
              {renderCustomIcon(lnk.icon)}
              <span className="font-jakarta font-medium text-sm text-white truncate">
                {lnk.label}
              </span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white shrink-0 transition-colors" strokeWidth={1.5} />
          </a>
        ))}
      </div>

      <div className="w-full h-px bg-white/[0.08] relative mt-1">
        <div
          className="w-1/3 h-px"
          style={{ backgroundColor: accent.primary }}
        />
      </div>
    </div>
  );
}
