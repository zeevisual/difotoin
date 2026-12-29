'use client';

import React, { useMemo, useState } from 'react';
import { FolderPlus, Plus, Tag } from 'lucide-react';
import { BIO_CATEGORY_PRESETS, BioPackageItem } from '@/types/studio-bio';
import BioPackageCardEditor from '@/components/bio/BioPackageCardEditor';

interface BioPackagesEditorProps {
  packages: BioPackageItem[];
  onChange: (next: BioPackageItem[]) => void;
}

const DEFAULT_THEME = 'Umum';

export default function BioPackagesEditor({
  packages,
  onChange,
}: BioPackagesEditorProps) {
  const [selectedTheme, setSelectedTheme] = useState<string>('Semua');
  const [newThemeInput, setNewThemeInput] = useState('');

  const themes = useMemo(() => {
    const uniq = Array.from(
      new Set(packages.map((p) => (p.category || '').trim() || DEFAULT_THEME))
    );
    return uniq;
  }, [packages]);

  const activeFilter =
    selectedTheme === 'Semua' || themes.includes(selectedTheme)
      ? selectedTheme
      : 'Semua';

  const visiblePackages = useMemo(() => {
    if (activeFilter === 'Semua') return packages;
    return packages.filter(
      (p) => ((p.category || '').trim() || DEFAULT_THEME) === activeFilter
    );
  }, [packages, activeFilter]);

  function updatePkg(id: string, patch: Partial<BioPackageItem>) {
    onChange(packages.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }

  function addPackageInTheme(themeName: string) {
    const cleanTheme = themeName.trim() || DEFAULT_THEME;
    onChange([
      ...packages,
      {
        id: `pkg-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        category: cleanTheme,
        name: 'Paket Baru',
        price: 'Rp 450rb',
        badge: 'Promo',
        duration: '60 Menit',
        description: `Paket sesi foto ${cleanTheme} dengan arahan pose natural.`,
        features: [
          '20 Foto Edit Premium',
          'Semua File Asli Google Drive',
          'Pilih Foto Online Bukafoto',
        ],
        isPopular: false,
      },
    ]);
    setSelectedTheme(cleanTheme);
  }

  function handleCreateTheme(themeRaw: string) {
    const clean = themeRaw.trim();
    if (!clean) return;
    if (!themes.includes(clean)) {
      addPackageInTheme(clean);
    } else {
      setSelectedTheme(clean);
    }
    setNewThemeInput('');
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Header & Add Theme Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h4 className="font-jakarta font-bold text-sm text-white">
            Pricelist Per Tema (Wisuda, Wedding, dll.)
          </h4>
          <p className="font-jakarta text-[11px] text-slate-400">
            Kelompokkan paket berdasarkan tema. Bisa tambah tema kustom sendiri bebas.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            addPackageInTheme(
              activeFilter === 'Semua' ? themes[0] || 'Wisuda' : activeFilter
            )
          }
          className="self-start lg:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-jakarta font-bold text-xs"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>
            Tambah Paket {activeFilter !== 'Semua' ? `di "${activeFilter}"` : ''}
          </span>
        </button>
      </div>

      {/* Add Custom Theme Input + Preset Chips */}
      <div className="p-4 bg-white/[0.03] border border-white/10 flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={newThemeInput}
            onChange={(e) => setNewThemeInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleCreateTheme(newThemeInput);
              }
            }}
            placeholder="Tambah tema baru (misal: Engagement, Newborn, Produk)..."
            className="flex-1 bg-[#08101E] text-white placeholder:text-slate-500 border border-white/15 px-3 py-2 text-xs font-jakarta focus:outline-none focus:border-cyan-400"
          />
          <button
            type="button"
            onClick={() => handleCreateTheme(newThemeInput)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-cyan-400 hover:text-slate-950 text-cyan-200 border border-cyan-400/35 font-jakarta font-bold text-xs shrink-0"
          >
            <FolderPlus className="w-3.5 h-3.5" />
            <span>Buat Tema</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[10px] text-slate-400 uppercase mr-1">
            Preset:
          </span>
          {BIO_CATEGORY_PRESETS.filter((p) => !themes.includes(p)).map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handleCreateTheme(preset)}
              className="px-2.5 py-1 bg-white/[0.04] hover:bg-cyan-400/20 border border-white/10 hover:border-cyan-400/40 text-[10px] font-jakarta font-semibold text-slate-300 hover:text-cyan-200"
            >
              + {preset}
            </button>
          ))}
        </div>
      </div>

      {/* Theme Filter Tabs */}
      {themes.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedTheme('Semua')}
            className={`px-3 py-1.5 text-[11px] font-jakarta font-bold border ${
              activeFilter === 'Semua'
                ? 'bg-cyan-400 text-slate-950 border-cyan-400'
                : 'bg-white/[0.04] text-slate-300 border-white/15 hover:text-white'
            }`}
          >
            Semua Tema ({packages.length})
          </button>
          {themes.map((t) => {
            const count = packages.filter(
              (p) => ((p.category || '').trim() || DEFAULT_THEME) === t
            ).length;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setSelectedTheme(t)}
                className={`px-3 py-1.5 text-[11px] font-jakarta font-bold border inline-flex items-center gap-1.5 ${
                  activeFilter === t
                    ? 'bg-cyan-400 text-slate-950 border-cyan-400'
                    : 'bg-white/[0.04] text-slate-300 border-white/15 hover:text-white'
                }`}
              >
                <Tag className="w-3 h-3" />
                <span>{t} ({count})</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Package Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visiblePackages.map((pkg) => (
          <BioPackageCardEditor
            key={pkg.id}
            pkg={pkg}
            onUpdate={updatePkg}
            onDelete={(id) => onChange(packages.filter((p) => p.id !== id))}
          />
        ))}
      </div>

      <datalist id="bio-pkg-themes">
        {Array.from(new Set([...themes, ...BIO_CATEGORY_PRESETS])).map((t) => (
          <option key={t} value={t} />
        ))}
      </datalist>
    </div>
  );
}
