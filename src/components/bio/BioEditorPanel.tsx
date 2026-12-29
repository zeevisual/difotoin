'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Check, Copy, ExternalLink, Loader2, Save, Sparkles } from 'lucide-react';
import { StudioBioProfile } from '@/types/studio-bio';
import { createDefaultStudioBio, fetchStudioBio, saveStudioBio } from '@/services/studio-bio-service';
import { StudioSubscription } from '@/types/difotoin';
import { compressPortfolioImage } from '@/utils/image-compressor';
import BioProfileForm from '@/components/bio/BioProfileForm';
import BioPortfolioUploader from '@/components/bio/BioPortfolioUploader';
import BioPackagesEditor from '@/components/bio/BioPackagesEditor';
import BioLinksTestimonialsEditor from '@/components/bio/BioLinksTestimonialsEditor';

interface BioEditorPanelProps {
  studio: StudioSubscription;
}

type EditorSubTab = 'profile' | 'portfolio' | 'packages' | 'links';

export default function BioEditorPanel({ studio }: BioEditorPanelProps) {
  const [subTab, setSubTab] = useState<EditorSubTab>('profile');
  const [profile, setProfile] = useState<StudioBioProfile>(() =>
    createDefaultStudioBio({
      studio_slug: studio.studio_slug,
      studio_name: studio.studio_name,
      whatsapp: studio.whatsapp_number,
    })
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const publicUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/${studio.studio_slug}/link`
      : `https://bukafoto.my.id/${studio.studio_slug}/link`;

  useEffect(() => {
    let active = true;
    async function load() {
      setIsLoading(true);
      const { profile: loaded } = await fetchStudioBio(studio.studio_slug, {
        studio_name: studio.studio_name,
        whatsapp: studio.whatsapp_number,
      });
      if (active) {
        setProfile(loaded);
        setIsLoading(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [studio.studio_slug, studio.studio_name, studio.whatsapp_number]);

  function showNotice(msg: string) {
    setNotice(msg);
  }

  async function handleSave() {
    setIsSaving(true);
    setNotice(null);
    const res = await saveStudioBio(profile);
    setProfile(res.profile);
    setIsSaving(false);
    if (res.cloudSynced) {
      setNotice('✓ Halaman Bio & Portofolio tersimpan ke Cloud & langsung live!');
    } else {
      setNotice(`Tersimpan lokal (${res.error || 'cloud offline'}).`);
    }
  }

  async function handleUploadSingle(
    e: React.ChangeEvent<HTMLInputElement>,
    field: 'avatar_url' | 'cover_url',
    maxDim: number
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const res = await compressPortfolioImage(file, {
        maxDim,
        quality: 0.78,
        targetMaxKb: field === 'avatar_url' ? 40 : 120,
      });
      setProfile((prev) => ({ ...prev, [field]: res.dataUrl }));
      setNotice(
        field === 'avatar_url'
          ? 'Foto profil diperbarui — jangan lupa klik Simpan Bio!'
          : 'Foto sampul diperbarui — jangan lupa klik Simpan Bio!'
      );
    } catch {
      setNotice('Gagal memproses gambar. Gunakan JPG/PNG/WebP.');
    } finally {
      e.target.value = '';
    }
  }

  if (isLoading) {
    return (
      <div className="glass-panel p-10 text-center text-slate-300 text-xs font-jakarta flex items-center justify-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
        <span>Memuat editor Bio &amp; Portofolio {studio.studio_name}...</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Top Share Bar */}
      <div className="glass-panel border border-cyan-400/35 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-300">
            <Sparkles className="w-3.5 h-3.5" />
            HALAMAN BIO &amp; PORTOFOLIO PUBLIK (PASANG DI BIO INSTAGRAM)
          </span>
          <div className="font-mono font-bold text-sm sm:text-base text-white break-all">
            {publicUrl}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard.writeText(publicUrl);
              setCopiedLink(true);
              if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
              copyTimerRef.current = setTimeout(() => setCopiedLink(false), 2000);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 font-jakarta font-bold text-xs"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Tersalin!' : 'Salin Link Bio'}</span>
          </button>

          <Link
            href={`/${studio.studio_slug}/link`}
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-cyan-400/20 text-cyan-200 border border-cyan-400/35 font-jakarta font-bold text-xs"
          >
            <span>Lihat Halaman</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            disabled={isSaving}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-jakarta font-extrabold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(34,211,238,0.28)] disabled:opacity-60"
          >
            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>{isSaving ? 'Menyimpan...' : 'Simpan & Publish'}</span>
          </button>
        </div>
      </div>

      {notice && (
        <div className="px-4 py-3 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 font-jakarta text-xs font-semibold">
          {notice}
        </div>
      )}

      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'profile', label: '1. Profil & Tema' },
            { id: 'portfolio', label: `2. Upload Karya (${profile.portfolio.length})` },
            { id: 'packages', label: `3. Paket Harga (${profile.packages.length})` },
            { id: 'links', label: '4. Link, Stat & Testimoni' },
          ] as Array<{ id: EditorSubTab; label: string }>
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className={`px-4 py-2 rounded-xl font-jakarta font-bold text-xs border transition-all ${
              subTab === tab.id
                ? 'bg-cyan-400 text-slate-950 border-cyan-400'
                : 'bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/10'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="glass-panel border border-white/10 p-5 sm:p-6">
        {subTab === 'profile' && (
          <BioProfileForm
            profile={profile}
            onChange={setProfile}
            onUploadSingle={handleUploadSingle}
          />
        )}

        {subTab === 'portfolio' && (
          <BioPortfolioUploader
            portfolio={profile.portfolio}
            coverUrl={profile.cover_url}
            drivePortfolioUrl={profile.drive_portfolio_url}
            onChangePortfolio={(portfolio) => setProfile((prev) => ({ ...prev, portfolio }))}
            onChangeCover={(cover_url) => setProfile((prev) => ({ ...prev, cover_url }))}
            onChangeDriveUrl={(drive_portfolio_url) => setProfile((prev) => ({ ...prev, drive_portfolio_url }))}
            onNotice={showNotice}
          />
        )}

        {subTab === 'packages' && (
          <BioPackagesEditor
            packages={profile.packages}
            onChange={(packages) => setProfile((prev) => ({ ...prev, packages }))}
          />
        )}

        {subTab === 'links' && (
          <BioLinksTestimonialsEditor
            stats={profile.stats}
            customLinks={profile.custom_links}
            testimonials={profile.testimonials}
            onChangeStats={(stats) => setProfile((prev) => ({ ...prev, stats }))}
            onChangeLinks={(custom_links) => setProfile((prev) => ({ ...prev, custom_links }))}
            onChangeTestimonials={(testimonials) => setProfile((prev) => ({ ...prev, testimonials }))}
          />
        )}
      </div>
    </div>
  );
}
