'use client';

import React, { useRef, useState } from 'react';
import { FolderOpen, ImagePlus, Link2, Loader2, Upload } from 'lucide-react';
import { BIO_CATEGORY_PRESETS, BioPortfolioItem, MAX_DIRECT_UPLOAD_PHOTOS } from '@/types/studio-bio';
import { compressPortfolioImage } from '@/utils/image-compressor';
import { parseGoogleDriveFolderId } from '@/lib/drive-utils';
import BioPortfolioGridEditor from '@/components/bio/BioPortfolioGridEditor';

interface BioPortfolioUploaderProps {
  portfolio: BioPortfolioItem[];
  coverUrl: string;
  drivePortfolioUrl: string;
  onChangePortfolio: (items: BioPortfolioItem[]) => void;
  onChangeCover: (url: string) => void;
  onChangeDriveUrl: (url: string) => void;
  onNotice: (msg: string) => void;
}

export default function BioPortfolioUploader({
  portfolio,
  coverUrl,
  drivePortfolioUrl,
  onChangePortfolio,
  onChangeCover,
  onChangeDriveUrl,
  onNotice,
}: BioPortfolioUploaderProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isImportingDrive, setIsImportingDrive] = useState(false);
  const [defaultCategory, setDefaultCategory] = useState('Wisuda');
  const [manualUrl, setManualUrl] = useState('');
  const [manualTitle, setManualTitle] = useState('');

  const directUploadCount = portfolio.filter((p) => p.source === 'upload').length;

  async function handleFilesSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const remaining = Math.max(0, MAX_DIRECT_UPLOAD_PHOTOS - directUploadCount);
    if (remaining <= 0) {
      onNotice(`Batas ${MAX_DIRECT_UPLOAD_PHOTOS} foto upload langsung tercapai. Gunakan impor Google Drive untuk lebih banyak karya.`);
      e.target.value = '';
      return;
    }

    setIsUploading(true);
    try {
      const picked = files.slice(0, remaining);
      const added: BioPortfolioItem[] = [];
      for (const file of picked) {
        const res = await compressPortfolioImage(file, {
          maxDim: 860,
          quality: 0.74,
          targetMaxKb: 80,
        });
        added.push({
          id: `up-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title: file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').slice(0, 42) || 'Karya Terbaru',
          category: defaultCategory,
          imageUrl: res.dataUrl,
          aspectRatio: res.aspectRatio,
          featured: portfolio.length === 0 && added.length === 0,
          source: 'upload',
        });
      }
      onChangePortfolio([...added, ...portfolio]);
      onNotice(`${added.length} foto berhasil dikompresi & ditambahkan ke portofolio!`);
    } catch {
      onNotice('Sebagian file gagal diproses. Gunakan format JPG, PNG, atau WebP.');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  }

  async function handleImportDrive() {
    const folderId = parseGoogleDriveFolderId(drivePortfolioUrl);
    if (!folderId || folderId === 'demo-zeevisual-folder') {
      onNotice('Tempel link folder Google Drive portofolio yang valid terlebih dahulu.');
      return;
    }
    setIsImportingDrive(true);
    try {
      const res = await fetch(`/api/drive/${encodeURIComponent(folderId)}?strict=1`);
      const data = await res.json();
      if (!Array.isArray(data.photos) || data.photos.length === 0) {
        onNotice(data.warning || 'Folder kosong atau belum dibuka untuk Publik (Anyone with the link).');
        return;
      }
      const existingIds = new Set(portfolio.map((p) => p.id));
      const imported: BioPortfolioItem[] = data.photos
        .slice(0, 24)
        .filter((ph: { id: string }) => !existingIds.has(`gd-${ph.id}`))
        .map((ph: { id: string; name: string; thumbnailUrl: string; fullResUrl: string; aspectRatio?: 'portrait' | 'landscape' | 'square' }, idx: number) => ({
          id: `gd-${ph.id}`,
          title: ph.name.replace(/\.[^.]+$/, '').slice(0, 42),
          category: defaultCategory,
          imageUrl: ph.thumbnailUrl,
          fullResUrl: ph.fullResUrl,
          aspectRatio: ph.aspectRatio || (idx % 4 === 0 ? 'landscape' : 'portrait'),
          featured: idx === 0 && portfolio.length === 0,
          source: 'drive' as const,
        }));
      onChangePortfolio([...imported, ...portfolio]);
      onNotice(`${imported.length} foto berhasil diimpor dari Google Drive!`);
    } catch {
      onNotice('Gagal menghubungi folder Google Drive. Pastikan akses publik.');
    } finally {
      setIsImportingDrive(false);
    }
  }

  function handleAddManualUrl() {
    const trimmed = manualUrl.trim();
    if (!/^https?:\/\//i.test(trimmed) && !trimmed.startsWith('/')) {
      onNotice('Masukkan URL gambar diawali https://');
      return;
    }
    const item: BioPortfolioItem = {
      id: `url-${Date.now()}`,
      title: manualTitle.trim() || 'Karya Pilihan',
      category: defaultCategory,
      imageUrl: trimmed,
      aspectRatio: 'portrait',
      source: 'url',
    };
    onChangePortfolio([item, ...portfolio]);
    setManualUrl('');
    setManualTitle('');
    onNotice('Karya dari URL berhasil ditambahkan.');
  }

  function updateItem(id: string, patch: Partial<BioPortfolioItem>) {
    onChangePortfolio(portfolio.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Default Category & Direct Multi-Upload */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-5 bg-white/[0.03] border border-white/10 rounded-xl p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-jakarta font-bold text-xs text-white inline-flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5 text-cyan-400" />
              Upload Foto Karya Langsung
            </span>
            <span className="font-mono text-[10px] text-cyan-300">
              {directUploadCount}/{MAX_DIRECT_UPLOAD_PHOTOS}
            </span>
          </div>
          <select
            value={defaultCategory}
            onChange={(e) => setDefaultCategory(e.target.value)}
            aria-label="Kategori default karya"
            className="bg-[#08101E] text-white border border-white/15 rounded-lg px-3 py-2 text-xs font-jakarta"
          >
            {BIO_CATEGORY_PRESETS.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <input ref={fileRef} type="file" accept="image/*" multiple onChange={handleFilesSelected} className="hidden" />
          <button
            type="button"
            disabled={isUploading}
            onClick={() => fileRef.current?.click()}
            className="w-full py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-jakarta font-extrabold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImagePlus className="w-4 h-4" />}
            <span>{isUploading ? 'Mengompresi...' : 'Pilih Foto dari HP / Laptop'}</span>
          </button>
          <p className="font-jakarta text-[10px] text-slate-400 leading-snug">
            Otomatis dikompresi ringan agar cepat dimuat pengunjung (bisa pilih banyak sekaligus).
          </p>
        </div>

        {/* Google Drive & Manual URL Import */}
        <div className="md:col-span-7 bg-white/[0.03] border border-white/10 rounded-xl p-4 flex flex-col gap-3">
          <span className="font-jakarta font-bold text-xs text-white inline-flex items-center gap-1.5">
            <FolderOpen className="w-3.5 h-3.5 text-amber-300" />
            Atau Impor Folder Google Drive Portofolio (Hingga 24 Foto)
          </span>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={drivePortfolioUrl}
              onChange={(e) => onChangeDriveUrl(e.target.value)}
              placeholder="Tempel link folder Google Drive publik..."
              className="flex-1 bg-white/[0.04] text-white placeholder:text-slate-500 border border-white/15 rounded-lg px-3 py-2 text-xs font-jakarta focus:outline-none focus:border-cyan-400"
            />
            <button
              type="button"
              disabled={isImportingDrive}
              onClick={handleImportDrive}
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-amber-300 hover:text-slate-950 text-amber-200 border border-amber-300/35 font-jakarta font-bold text-xs shrink-0 inline-flex items-center justify-center gap-1.5"
            >
              {isImportingDrive ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FolderOpen className="w-3.5 h-3.5" />}
              <span>{isImportingDrive ? 'Mengimpor...' : 'Impor Drive'}</span>
            </button>
          </div>
          <div className="h-px bg-white/10" />
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={manualTitle}
              onChange={(e) => setManualTitle(e.target.value)}
              placeholder="Judul karya"
              className="sm:w-36 bg-white/[0.04] text-white placeholder:text-slate-500 border border-white/15 rounded-lg px-3 py-2 text-xs font-jakarta"
            />
            <input
              type="text"
              value={manualUrl}
              onChange={(e) => setManualUrl(e.target.value)}
              placeholder="Atau tempel URL foto https://..."
              className="flex-1 bg-white/[0.04] text-white placeholder:text-slate-500 border border-white/15 rounded-lg px-3 py-2 text-xs font-jakarta"
            />
            <button
              type="button"
              onClick={handleAddManualUrl}
              className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 font-jakarta font-bold text-xs inline-flex items-center justify-center gap-1 shrink-0"
            >
              <Link2 className="w-3.5 h-3.5" />
              <span>Tambah</span>
            </button>
          </div>
        </div>
      </div>

      {/* Curated Portfolio Grid Editor */}
      <BioPortfolioGridEditor
        portfolio={portfolio}
        coverUrl={coverUrl}
        onUpdateItem={updateItem}
        onDeleteItem={(id) => onChangePortfolio(portfolio.filter((p) => p.id !== id))}
        onSelectCover={(item) => {
          onChangeCover(item.fullResUrl || item.imageUrl);
          onNotice(`"${item.title}" dijadikan foto sampul Hero!`);
        }}
      />
    </div>
  );
}
