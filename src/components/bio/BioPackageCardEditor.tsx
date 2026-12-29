'use client';

import React from 'react';
import { Sparkles, Trash2 } from 'lucide-react';
import { BioPackageItem } from '@/types/studio-bio';

interface BioPackageCardEditorProps {
  pkg: BioPackageItem;
  onUpdate: (id: string, patch: Partial<BioPackageItem>) => void;
  onDelete: (id: string) => void;
}

export default function BioPackageCardEditor({
  pkg,
  onUpdate,
  onDelete,
}: BioPackageCardEditorProps) {
  return (
    <div
      className={`p-4 bg-white/[0.03] border flex flex-col gap-3 ${
        pkg.isPopular ? 'border-cyan-400/60' : 'border-white/10'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <label className="inline-flex items-center gap-1.5 text-[11px] font-jakarta text-cyan-200 cursor-pointer">
          <input
            type="checkbox"
            checked={Boolean(pkg.isPopular)}
            onChange={(e) => onUpdate(pkg.id, { isPopular: e.target.checked })}
            className="accent-cyan-400"
          />
          <Sparkles className="w-3 h-3" />
          <span>Favorit</span>
        </label>
        <button
          type="button"
          onClick={() => onDelete(pkg.id)}
          className="p-1.5 bg-white/5 hover:bg-rose-500/20 text-slate-300 hover:text-rose-200"
          aria-label="Hapus paket"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <input
          type="text"
          list="bio-pkg-themes"
          value={pkg.category || ''}
          onChange={(e) => onUpdate(pkg.id, { category: e.target.value })}
          placeholder="Tema (Wisuda / Wedding)"
          aria-label="Tema pricelist paket"
          className="col-span-2 bg-[#08101E] text-cyan-200 border border-cyan-400/30 px-3 py-2 text-xs font-mono font-bold"
        />
        <input
          type="text"
          value={pkg.name}
          onChange={(e) => onUpdate(pkg.id, { name: e.target.value })}
          placeholder="Nama Paket"
          aria-label="Nama paket"
          className="bg-white/[0.04] text-white border border-white/15 px-3 py-2 text-xs font-jakarta font-bold"
        />
        <input
          type="text"
          value={pkg.price}
          onChange={(e) => onUpdate(pkg.id, { price: e.target.value })}
          placeholder="Rp 350rb"
          aria-label="Harga paket"
          className="bg-white/[0.04] text-cyan-300 border border-white/15 px-3 py-2 text-xs font-mono font-bold"
        />
        <input
          type="text"
          value={pkg.duration || ''}
          onChange={(e) => onUpdate(pkg.id, { duration: e.target.value })}
          placeholder="Durasi (60 Menit)"
          aria-label="Durasi sesi"
          className="bg-white/[0.04] text-slate-200 border border-white/15 px-3 py-2 text-xs font-jakarta"
        />
        <input
          type="text"
          value={pkg.badge || ''}
          onChange={(e) => onUpdate(pkg.id, { badge: e.target.value })}
          placeholder="Label (Terlaris)"
          aria-label="Label paket"
          className="bg-white/[0.04] text-slate-200 border border-white/15 px-3 py-2 text-xs font-jakarta"
        />
      </div>

      <input
        type="text"
        value={pkg.description}
        onChange={(e) => onUpdate(pkg.id, { description: e.target.value })}
        placeholder="Deskripsi singkat paket"
        aria-label="Deskripsi paket"
        className="bg-white/[0.04] text-slate-200 border border-white/15 px-3 py-2 text-xs font-jakarta"
      />
      <textarea
        rows={3}
        value={pkg.features.join('\n')}
        onChange={(e) =>
          onUpdate(pkg.id, {
            features: e.target.value
              .split('\n')
              .map((line) => line.trim())
              .filter(Boolean),
          })
        }
        placeholder="1 baris = 1 benefit"
        aria-label="Daftar benefit paket"
        className="w-full bg-white/[0.04] text-slate-200 border border-white/15 px-3 py-2 text-xs font-jakarta leading-relaxed"
      />
    </div>
  );
}
