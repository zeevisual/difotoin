'use client';

import React from 'react';
import { Star, Trash2 } from 'lucide-react';
import { BIO_CATEGORY_PRESETS, BioPortfolioItem } from '@/types/studio-bio';

interface BioPortfolioGridEditorProps {
  portfolio: BioPortfolioItem[];
  coverUrl: string;
  onUpdateItem: (id: string, patch: Partial<BioPortfolioItem>) => void;
  onDeleteItem: (id: string) => void;
  onSelectCover: (item: BioPortfolioItem) => void;
}

export default function BioPortfolioGridEditor({
  portfolio,
  coverUrl,
  onUpdateItem,
  onDeleteItem,
  onSelectCover,
}: BioPortfolioGridEditorProps) {
  if (portfolio.length === 0) {
    return (
      <div className="p-8 text-center rounded-xl border border-dashed border-white/15 text-slate-400 text-xs font-jakarta">
        Belum ada karya. Upload beberapa foto atau impor dari folder Google Drive di atas.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {portfolio.map((item) => {
        const isCover =
          coverUrl === item.imageUrl ||
          Boolean(item.fullResUrl && coverUrl === item.fullResUrl);
        return (
          <div
            key={item.id}
            className={`bg-white/[0.03] border rounded-xl overflow-hidden flex flex-col ${
              isCover ? 'border-amber-300/70' : 'border-white/10'
            }`}
          >
            <div className="relative aspect-[4/5] bg-[#070B14]">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute top-1.5 right-1.5 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onUpdateItem(item.id, { featured: !item.featured })}
                  title="Jadikan karya sorotan besar"
                  aria-label="Jadikan karya sorotan besar"
                  className={`p-1.5 rounded-lg ${
                    item.featured
                      ? 'bg-amber-300 text-slate-950'
                      : 'bg-black/65 text-white'
                  }`}
                >
                  <Star className={`w-3 h-3 ${item.featured ? 'fill-slate-950' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteItem(item.id)}
                  title="Hapus karya"
                  aria-label="Hapus karya"
                  className="p-1.5 rounded-lg bg-black/65 hover:bg-rose-500 text-white"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => onSelectCover(item)}
                className={`absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded text-[10px] font-jakarta font-bold ${
                  isCover
                    ? 'bg-amber-300 text-slate-950'
                    : 'bg-black/70 text-slate-200 hover:bg-white hover:text-slate-950'
                }`}
              >
                {isCover ? 'Sampul Aktif' : 'Set Sampul'}
              </button>
            </div>
            <div className="p-2 flex flex-col gap-1.5">
              <input
                type="text"
                value={item.title}
                onChange={(e) => onUpdateItem(item.id, { title: e.target.value })}
                aria-label="Judul karya"
                className="w-full bg-white/[0.04] text-white border border-white/10 rounded px-2 py-1 text-[11px] font-jakarta"
              />
              <select
                value={item.category}
                onChange={(e) => onUpdateItem(item.id, { category: e.target.value })}
                aria-label="Kategori karya"
                className="w-full bg-[#08101E] text-cyan-200 border border-white/10 rounded px-1.5 py-1 text-[10px] font-jakarta"
              >
                {BIO_CATEGORY_PRESETS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        );
      })}
    </div>
  );
}
