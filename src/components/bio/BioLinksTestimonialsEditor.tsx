'use client';

import React from 'react';
import { Link2, Plus, Quote, Trash2 } from 'lucide-react';
import {
  BioCustomLink,
  BioStatItem,
  BioTestimonial,
} from '@/types/studio-bio';

interface BioLinksTestimonialsEditorProps {
  stats: BioStatItem[];
  customLinks: BioCustomLink[];
  testimonials: BioTestimonial[];
  onChangeStats: (next: BioStatItem[]) => void;
  onChangeLinks: (next: BioCustomLink[]) => void;
  onChangeTestimonials: (next: BioTestimonial[]) => void;
}

export default function BioLinksTestimonialsEditor({
  stats,
  customLinks,
  testimonials,
  onChangeStats,
  onChangeLinks,
  onChangeTestimonials,
}: BioLinksTestimonialsEditorProps) {
  return (
    <div className="flex flex-col gap-6">
      {/* Highlight Stats */}
      <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 flex flex-col gap-3">
        <span className="font-jakarta font-bold text-xs text-white uppercase tracking-wider">
          Angka Kepercayaan (3 Stat Hero)
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {stats.map((st, idx) => (
            <div key={idx} className="flex gap-2">
              <input
                type="text"
                value={st.value}
                onChange={(e) => {
                  const next = stats.slice();
                  next[idx] = { ...st, value: e.target.value };
                  onChangeStats(next);
                }}
                placeholder="120+"
                className="w-24 bg-white/[0.04] text-amber-200 border border-white/15 rounded-lg px-2.5 py-2 text-xs font-mono font-bold"
              />
              <input
                type="text"
                value={st.label}
                onChange={(e) => {
                  const next = stats.slice();
                  next[idx] = { ...st, label: e.target.value };
                  onChangeStats(next);
                }}
                placeholder="Sesi Selesai"
                className="flex-1 bg-white/[0.04] text-white border border-white/15 rounded-lg px-2.5 py-2 text-xs font-jakarta"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Extra Custom Bio Links */}
      <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-jakarta font-bold text-xs text-white inline-flex items-center gap-1.5 uppercase tracking-wider">
            <Link2 className="w-3.5 h-3.5 text-cyan-400" />
            Tautan Tambahan di Bio
          </span>
          <button
            type="button"
            onClick={() =>
              onChangeLinks([
                ...customLinks,
                {
                  id: `lnk-${Date.now()}`,
                  label: 'Lokasi Studio',
                  subtitle: 'Buka Google Maps',
                  url: 'https://maps.google.com',
                  icon: 'map',
                },
              ])
            }
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan-400/15 hover:bg-cyan-400 hover:text-slate-950 text-cyan-200 border border-cyan-400/35 font-jakarta font-bold text-[11px]"
          >
            <Plus className="w-3 h-3" />
            <span>Tambah Link</span>
          </button>
        </div>

        {customLinks.length === 0 ? (
          <p className="font-jakarta text-[11px] text-slate-400">
            Instagram, TikTok, WhatsApp, Pricelist, &amp; Akses Galeri Klien sudah otomatis tampil. Tambahkan link lain seperti Google Maps atau katalog cetak di sini.
          </p>
        ) : (
          <div className="flex flex-col gap-2.5">
            {customLinks.map((lnk) => (
              <div key={lnk.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <input
                  type="text"
                  value={lnk.label}
                  onChange={(e) =>
                    onChangeLinks(customLinks.map((l) => (l.id === lnk.id ? { ...l, label: e.target.value } : l)))
                  }
                  placeholder="Label tombol"
                  className="sm:col-span-3 bg-white/[0.04] text-white border border-white/15 rounded-lg px-2.5 py-2 text-xs font-jakarta"
                />
                <input
                  type="text"
                  value={lnk.url}
                  onChange={(e) =>
                    onChangeLinks(customLinks.map((l) => (l.id === lnk.id ? { ...l, url: e.target.value } : l)))
                  }
                  placeholder="https://..."
                  className="sm:col-span-5 bg-white/[0.04] text-cyan-200 border border-white/15 rounded-lg px-2.5 py-2 text-xs font-mono"
                />
                <select
                  value={lnk.icon}
                  onChange={(e) =>
                    onChangeLinks(
                      customLinks.map((l) =>
                        l.id === lnk.id ? { ...l, icon: e.target.value as BioCustomLink['icon'] } : l
                      )
                    )
                  }
                  className="sm:col-span-3 bg-[#08101E] text-white border border-white/15 rounded-lg px-2 py-2 text-xs font-jakarta"
                >
                  <option value="globe">Website</option>
                  <option value="map">Lokasi Maps</option>
                  <option value="instagram">Instagram</option>
                  <option value="tiktok">TikTok</option>
                  <option value="calendar">Booking</option>
                  <option value="camera">Katalog</option>
                </select>
                <button
                  type="button"
                  onClick={() => onChangeLinks(customLinks.filter((l) => l.id !== lnk.id))}
                  className="sm:col-span-1 p-2 rounded-lg bg-white/5 hover:bg-rose-500/20 text-slate-300 hover:text-rose-200 flex items-center justify-center"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Testimonials */}
      <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-jakarta font-bold text-xs text-white inline-flex items-center gap-1.5 uppercase tracking-wider">
            <Quote className="w-3.5 h-3.5 text-amber-300" />
            Testimoni Klien
          </span>
          <button
            type="button"
            onClick={() =>
              onChangeTestimonials([
                ...testimonials,
                {
                  id: `t-${Date.now()}`,
                  clientName: 'Nama Klien',
                  sessionLabel: 'Sesi Wisuda',
                  quote: 'Hasil fotonya memuaskan dan proses pilih foto sangat cepat!',
                },
              ])
            }
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-300/15 hover:bg-amber-300 hover:text-slate-950 text-amber-200 border border-amber-300/35 font-jakarta font-bold text-[11px]"
          >
            <Plus className="w-3 h-3" />
            <span>Tambah Testimoni</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {testimonials.map((t) => (
            <div key={t.id} className="p-3 rounded-xl bg-black/25 border border-white/10 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={t.clientName}
                  onChange={(e) =>
                    onChangeTestimonials(testimonials.map((x) => (x.id === t.id ? { ...x, clientName: e.target.value } : x)))
                  }
                  placeholder="Nama Klien"
                  className="flex-1 bg-white/[0.04] text-white border border-white/15 rounded px-2.5 py-1.5 text-xs font-jakarta font-bold"
                />
                <input
                  type="text"
                  value={t.sessionLabel}
                  onChange={(e) =>
                    onChangeTestimonials(testimonials.map((x) => (x.id === t.id ? { ...x, sessionLabel: e.target.value } : x)))
                  }
                  placeholder="Wisuda"
                  className="w-28 bg-white/[0.04] text-amber-200 border border-white/15 rounded px-2 py-1.5 text-[11px] font-jakarta"
                />
                <button
                  type="button"
                  onClick={() => onChangeTestimonials(testimonials.filter((x) => x.id !== t.id))}
                  className="p-1.5 rounded bg-white/5 hover:bg-rose-500/20 text-slate-300 hover:text-rose-200"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <textarea
                rows={2}
                value={t.quote}
                onChange={(e) =>
                  onChangeTestimonials(testimonials.map((x) => (x.id === t.id ? { ...x, quote: e.target.value } : x)))
                }
                className="w-full bg-white/[0.04] text-slate-200 border border-white/15 rounded px-2.5 py-1.5 text-xs font-jakarta"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
