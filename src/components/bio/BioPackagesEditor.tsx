'use client';

import React from 'react';
import { Plus, Sparkles, Trash2 } from 'lucide-react';
import { BioPackageItem } from '@/types/studio-bio';

interface BioPackagesEditorProps {
  packages: BioPackageItem[];
  onChange: (next: BioPackageItem[]) => void;
}

export default function BioPackagesEditor({
  packages,
  onChange,
}: BioPackagesEditorProps) {
  function updatePkg(id: string, patch: Partial<BioPackageItem>) {
    onChange(packages.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }

  function handleAdd() {
    onChange([
      ...packages,
      {
        id: `pkg-${Date.now()}`,
        name: 'Paket Baru',
        price: 'Rp 450rb',
        badge: 'Promo',
        duration: '60 Menit',
        description: 'Sesi foto santai dengan arahan pose natural.',
        features: ['20 Foto Edit Premium', 'Semua File Asli Google Drive', 'Pilih Foto Online Bukafoto'],
        isPopular: false,
      },
    ]);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-jakarta font-bold text-sm text-white">
            Daftar Paket &amp; Pricelist Studio
          </h4>
          <p className="font-jakarta text-[11px] text-slate-400">
            Tampilkan harga mulai agar calon klien langsung yakin sebelum chat WhatsApp.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-jakarta font-bold text-xs"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Tambah Paket</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className={`p-4 rounded-xl bg-white/[0.03] border flex flex-col gap-3 ${
              pkg.isPopular ? 'border-amber-300/60' : 'border-white/10'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <label className="inline-flex items-center gap-1.5 text-[11px] font-jakarta text-amber-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(pkg.isPopular)}
                  onChange={(e) => updatePkg(pkg.id, { isPopular: e.target.checked })}
                  className="accent-amber-300"
                />
                <Sparkles className="w-3 h-3" />
                <span>Tandai Favorit</span>
              </label>
              <button
                type="button"
                onClick={() => onChange(packages.filter((p) => p.id !== pkg.id))}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 text-slate-300 hover:text-rose-200"
                aria-label="Hapus paket"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="text"
                value={pkg.name}
                onChange={(e) => updatePkg(pkg.id, { name: e.target.value })}
                placeholder="Nama Paket"
                className="bg-white/[0.04] text-white border border-white/15 rounded-lg px-3 py-2 text-xs font-jakarta font-bold"
              />
              <input
                type="text"
                value={pkg.price}
                onChange={(e) => updatePkg(pkg.id, { price: e.target.value })}
                placeholder="Rp 350rb"
                className="bg-white/[0.04] text-amber-200 border border-white/15 rounded-lg px-3 py-2 text-xs font-mono font-bold"
              />
              <input
                type="text"
                value={pkg.duration || ''}
                onChange={(e) => updatePkg(pkg.id, { duration: e.target.value })}
                placeholder="Durasi (60 Menit)"
                className="bg-white/[0.04] text-slate-200 border border-white/15 rounded-lg px-3 py-2 text-xs font-jakarta"
              />
              <input
                type="text"
                value={pkg.badge || ''}
                onChange={(e) => updatePkg(pkg.id, { badge: e.target.value })}
                placeholder="Label (Terlaris)"
                className="bg-white/[0.04] text-cyan-200 border border-white/15 rounded-lg px-3 py-2 text-xs font-jakarta"
              />
            </div>

            <input
              type="text"
              value={pkg.description}
              onChange={(e) => updatePkg(pkg.id, { description: e.target.value })}
              placeholder="Deskripsi singkat paket"
              className="bg-white/[0.04] text-slate-200 border border-white/15 rounded-lg px-3 py-2 text-xs font-jakarta"
            />

            <div>
              <span className="block font-mono text-[10px] text-slate-400 uppercase mb-1">
                Benefit (1 baris = 1 poin)
              </span>
              <textarea
                rows={3}
                value={pkg.features.join('\n')}
                onChange={(e) =>
                  updatePkg(pkg.id, {
                    features: e.target.value
                      .split('\n')
                      .map((line) => line.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full bg-white/[0.04] text-slate-200 border border-white/15 rounded-lg px-3 py-2 text-xs font-jakarta leading-relaxed"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
