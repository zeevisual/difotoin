'use client';

import React, { useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  BIO_ACCENT_STYLES,
  BioAccentTheme,
  BioPackageItem,
} from '@/types/studio-bio';

interface BioPublicPricelistProps {
  packages: BioPackageItem[];
  accentTheme: BioAccentTheme;
  onOpenBooking: (pkgLabel?: string) => void;
}

const DEFAULT_THEME = 'Umum';

export default function BioPublicPricelist({
  packages,
  accentTheme,
  onOpenBooking,
}: BioPublicPricelistProps) {
  const accent = BIO_ACCENT_STYLES[accentTheme] || BIO_ACCENT_STYLES.cyan;

  const themes = useMemo(() => {
    return Array.from(
      new Set(packages.map((p) => (p.category || '').trim() || DEFAULT_THEME))
    );
  }, [packages]);

  const [selectedTheme, setSelectedTheme] = useState<string>('');
  const activeTheme =
    selectedTheme && themes.includes(selectedTheme)
      ? selectedTheme
      : themes[0] || DEFAULT_THEME;

  const visiblePackages = useMemo(() => {
    if (themes.length <= 1) return packages;
    return packages.filter(
      (p) => ((p.category || '').trim() || DEFAULT_THEME) === activeTheme
    );
  }, [packages, themes.length, activeTheme]);

  if (packages.length === 0) return null;

  return (
    <section
      id="paket"
      className="w-full max-w-7xl mx-auto px-6 md:px-10 py-16 border-t border-white/[0.08] scroll-mt-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs tabular-nums" style={{ color: accent.text }}>
            02 · Pricelist &amp; paket
          </span>
          <h2 className="font-jakarta font-semibold text-2xl sm:text-3xl text-white tracking-[-0.02em]">
            Pilihan paket sesi foto
          </h2>
        </div>

        {themes.length > 1 && (
          <div className="flex flex-wrap items-center gap-2">
            {themes.map((theme) => {
              const active = theme === activeTheme;
              const count = packages.filter(
                (p) => ((p.category || '').trim() || DEFAULT_THEME) === theme
              ).length;
              return (
                <button
                  key={theme}
                  type="button"
                  onClick={() => setSelectedTheme(theme)}
                  className={`h-9 px-4 rounded-lg font-jakarta text-xs font-medium border transition-colors tabular-nums ${
                    active
                      ? `${accent.solidBtn} border-transparent`
                      : 'glass-panel text-slate-300 hover:text-white'
                  }`}
                >
                  {theme} ({count})
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div
        className={`grid grid-cols-1 gap-4 ${
          visiblePackages.length === 1
            ? 'md:grid-cols-1 max-w-lg'
            : visiblePackages.length === 2
              ? 'md:grid-cols-2'
              : 'md:grid-cols-3'
        }`}
      >
        {visiblePackages.map((pkg, idx) => {
          const pkgTheme = (pkg.category || '').trim() || DEFAULT_THEME;
          const bookingLabel =
            themes.length > 1
              ? `${pkgTheme} — ${pkg.name} (${pkg.price})`
              : `${pkg.name} (${pkg.price})`;

          return (
            <div
              key={pkg.id}
              className="glass-panel rounded-xl p-6 flex flex-col justify-between gap-6 border animate-fade-up"
              style={{
                borderColor: pkg.isPopular
                  ? accent.primary
                  : 'rgba(255,255,255,0.08)',
              }}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-xs tabular-nums"
                    style={{ color: pkg.isPopular ? accent.text : '#94a3b8' }}
                  >
                    {String(idx + 1).padStart(2, '0')} · {pkg.badge || pkg.duration || pkgTheme}
                  </span>
                </div>
                <div>
                  <h3 className="font-jakarta font-medium text-base text-white">
                    {pkg.name}
                  </h3>
                  <p
                    className="font-jakarta font-semibold text-3xl mt-1 tabular-nums tracking-[-0.02em]"
                    style={{ color: pkg.isPopular ? accent.primary : '#ffffff' }}
                  >
                    {pkg.price}
                  </p>
                </div>
                <p className="font-jakarta text-xs text-slate-300 leading-relaxed">
                  {pkg.description}
                </p>
                <ul className="flex flex-col gap-2 pt-3 border-t border-white/[0.08]">
                  {pkg.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 font-jakarta text-xs text-slate-300"
                    >
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5"
                        strokeWidth={1.5}
                        style={{ color: accent.primary }}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenBooking(bookingLabel)}
                className={`btn-futuristic w-full h-11 rounded-lg font-jakarta font-medium text-sm inline-flex items-center justify-center gap-1.5 ${
                  pkg.isPopular
                    ? accent.solidBtn
                    : 'bg-white/[0.08] hover:bg-white/[0.14] text-white border border-white/10'
                }`}
              >
                <span>Pilih paket</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
