'use client';

import React, { useRef } from 'react';
import { ImagePlus, Palette } from 'lucide-react';
import {
  BIO_ACCENT_STYLES,
  BioAccentTheme,
  StudioBioProfile,
} from '@/types/studio-bio';

interface BioProfileFormProps {
  profile: StudioBioProfile;
  onChange: (updater: (prev: StudioBioProfile) => StudioBioProfile) => void;
  onUploadSingle: (
    e: React.ChangeEvent<HTMLInputElement>,
    field: 'avatar_url' | 'cover_url',
    maxDim: number
  ) => Promise<void>;
}

const IDENTITY_FIELDS: Array<{
  label: string;
  key: keyof Pick<
    StudioBioProfile,
    'display_name' | 'handle' | 'location' | 'whatsapp' | 'instagram_url' | 'tiktok_url'
  >;
  ph: string;
}> = [
  { label: 'Nama Studio Tampil', key: 'display_name', ph: 'by.visuky' },
  { label: 'Handle / Username', key: 'handle', ph: '@by_visuky' },
  { label: 'Kota / Lokasi', key: 'location', ph: 'Aceh, Indonesia' },
  { label: 'Nomor WhatsApp Booking', key: 'whatsapp', ph: '6282297451637' },
  { label: 'URL Instagram', key: 'instagram_url', ph: 'https://instagram.com/by_visuky' },
  { label: 'URL TikTok / Website', key: 'tiktok_url', ph: 'https://tiktok.com/@...' },
];

export default function BioProfileForm({
  profile,
  onChange,
  onUploadSingle,
}: BioProfileFormProps) {
  const avatarInputRef = useRef<HTMLInputElement | null>(null);
  const coverInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-4 flex items-center gap-4">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-cyan-400/60 bg-[#070B14] shrink-0 flex items-center justify-center">
            {profile.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="font-fraunces font-bold text-2xl text-cyan-300">
                {profile.display_name.slice(0, 1).toUpperCase()}
              </span>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="font-jakarta font-bold text-xs text-white">
              Logo / Foto Profil
            </span>
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => void onUploadSingle(e, 'avatar_url', 320)}
            />
            <button
              type="button"
              onClick={() => avatarInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-jakarta font-semibold text-white border border-white/15"
            >
              <ImagePlus className="w-3.5 h-3.5 text-cyan-400" />
              <span>Upload Avatar</span>
            </button>
          </div>
        </div>

        <div className="md:col-span-8 flex items-center gap-4 bg-white/[0.03] border border-white/10 rounded-xl p-3">
          <img
            src={profile.cover_url || '/hero-album/model-1.jpg'}
            alt="Hero Cover"
            className="w-28 h-16 object-cover rounded-lg border border-white/15 shrink-0"
          />
          <div className="flex flex-col gap-1.5">
            <span className="font-jakarta font-bold text-xs text-white">
              Foto Sampul Utama (Hero)
            </span>
            <input
              ref={coverInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => void onUploadSingle(e, 'cover_url', 1080)}
            />
            <button
              type="button"
              onClick={() => coverInputRef.current?.click()}
              className="inline-flex self-start items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-jakarta font-semibold text-white border border-white/15"
            >
              <ImagePlus className="w-3.5 h-3.5 text-amber-300" />
              <span>Ganti Sampul</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {IDENTITY_FIELDS.map((f) => (
          <label key={f.key} className="flex flex-col gap-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              {f.label}
            </span>
            <input
              type="text"
              value={String(profile[f.key] || '')}
              onChange={(e) =>
                onChange((prev) => ({ ...prev, [f.key]: e.target.value }))
              }
              placeholder={f.ph}
              className="bg-white/[0.04] text-white placeholder:text-slate-500 border border-white/15 rounded-xl px-3 py-2.5 text-xs font-jakarta focus:outline-none focus:border-cyan-400"
            />
          </label>
        ))}
      </div>

      <label className="flex flex-col gap-1">
        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
          Tagline Singkat Hero
        </span>
        <input
          type="text"
          value={profile.tagline}
          onChange={(e) =>
            onChange((prev) => ({ ...prev, tagline: e.target.value }))
          }
          className="bg-white/[0.04] text-white border border-white/15 rounded-xl px-3 py-2.5 text-xs font-jakarta"
        />
      </label>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <label className="flex flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Judul Bagian Tentang
          </span>
          <input
            type="text"
            value={profile.about_title}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, about_title: e.target.value }))
            }
            className="bg-white/[0.04] text-white border border-white/15 rounded-xl px-3 py-2.5 text-xs font-jakarta"
          />
        </label>
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 inline-flex items-center gap-1">
            <Palette className="w-3 h-3" /> Warna Aksen Halaman Bio
          </span>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(BIO_ACCENT_STYLES) as BioAccentTheme[]).map((themeKey) => (
              <button
                key={themeKey}
                type="button"
                onClick={() =>
                  onChange((prev) => ({ ...prev, accent_theme: themeKey }))
                }
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[11px] font-jakarta font-bold border ${
                  profile.accent_theme === themeKey
                    ? 'border-white bg-white/15 text-white'
                    : 'border-white/10 bg-white/[0.03] text-slate-300'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ background: BIO_ACCENT_STYLES[themeKey].primary }}
                />
                <span>{BIO_ACCENT_STYLES[themeKey].label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <label className="flex flex-col gap-1">
        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
          Cerita Singkat Studio
        </span>
        <textarea
          rows={3}
          value={profile.about_text}
          onChange={(e) =>
            onChange((prev) => ({ ...prev, about_text: e.target.value }))
          }
          className="bg-white/[0.04] text-slate-200 border border-white/15 rounded-xl px-3 py-2.5 text-xs font-jakarta leading-relaxed"
        />
      </label>
    </div>
  );
}
