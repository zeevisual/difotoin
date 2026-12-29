'use client';

import React, { useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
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
    const uniq = Array.from(
      new Set(packages.map((p) => (p.category || '').trim() || DEFAULT_THEME))
    );
    return uniq;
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
      className="w-full max-w-7xl mx-auto px-4 md:px-10 py-14 border-t border-white/10 scroll-mt-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
        <div className="flex flex-col gap-2">
          <span
            className="font-mono text-[10px] uppercase tracking-[0.26em]"
            style={{ color: accent.text }}
          >
            02 // PRICELIST &amp; PAKET
          </span>
          <h2 className="font-jakarta font-extrabold text-2xl sm:text-4xl text-white uppercase tracking-[0.04em]">
            Pilihan Paket Sesi Foto
          </h2>
        </div>

        {/* Theme Switcher Tabs (Wisuda, Wedding, dll.) */}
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
                  className={`min-h-[40px] px-4 font-jakarta text-[11px] font-bold uppercase tracking-[0.14em] border transition-all ${
                    active
                      ? `${accent.solidBtn} border-transparent`
                      : 'glass-panel text-slate-300 border-white/15 hover:text-white'
                  }`}
                  style={
                    active ? { boxShadow: `0 0 18px ${accent.glow}` } : undefined
                  }
                >
                  {theme} ({count})
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Responsive Grid matching package count */}
      <div
        className={`grid grid-cols-1 gap-5 ${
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
              className="glass-panel p-6 flex flex-col justify-between gap-6 border transition-all duration-300 hover:-translate-y-1 animate-fade-up"
              style={{
                borderColor: pkg.isPopular
                  ? accent.primary
                  : 'rgba(255,255,255,0.14)',
                boxShadow: pkg.isPopular ? `0 0 30px ${accent.glow}` : undefined,
              }}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-0.5 border"
                    style={{
                      color: accent.text,
                      borderColor: accent.border,
                      background: accent.softBg,
                    }}
                  >
                    {String(idx + 1).padStart(2, '0')} //{' '}
                    {pkg.badge || pkg.duration || pkgTheme}
                  </span>
                  {pkg.isPopular && (
                    <Sparkles className="w-4 h-4" style={{ color: accent.primary }} />
                  )}
                </div>
                <div>
                  <h3 className="font-jakarta font-bold text-xl text-white uppercase tracking-wide">
                    {pkg.name}
                  </h3>
                  <p
                    className="font-jakarta font-extrabold text-3xl mt-1"
                    style={{ color: accent.primary }}
                  >
                    {pkg.price}
                  </p>
                </div>
                <p className="font-jakarta text-xs text-slate-300 leading-relaxed">
                  {pkg.description}
                </p>
                <ul className="flex flex-col gap-2 pt-3 border-t border-white/10">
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
                onClick={() => onOpenBooking(bookingLabel)}
                className={`btn-futuristic w-full min-h-[46px] font-jakarta font-extrabold text-xs uppercase tracking-[0.14em] inline-flex items-center justify-center gap-1.5 ${
                  pkg.isPopular
                    ? accent.solidBtn
                    : 'bg-white/10 hover:bg-white/20 text-white border border-white/15'
                }`}
              >
                <span>Pilih Paket Ini</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
