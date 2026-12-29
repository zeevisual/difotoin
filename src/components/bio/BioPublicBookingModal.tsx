'use client';

import React, { useEffect, useState } from 'react';
import { Calendar, MapPin, MessageCircle, Sparkles, X } from 'lucide-react';
import {
  BIO_ACCENT_STYLES,
  BioAccentTheme,
  BioPackageItem,
} from '@/types/studio-bio';

interface BioPublicBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  studioName: string;
  whatsapp: string;
  accentTheme: BioAccentTheme;
  packages: BioPackageItem[];
  initialPackageName?: string;
}

export default function BioPublicBookingModal({
  isOpen,
  onClose,
  studioName,
  whatsapp,
  accentTheme,
  packages,
  initialPackageName = '',
}: BioPublicBookingModalProps) {
  const accent = BIO_ACCENT_STYLES[accentTheme] || BIO_ACCENT_STYLES.gold;
  const [clientName, setClientName] = useState('');
  const [selectedPkg, setSelectedPkg] = useState(
    initialPackageName || packages[0]?.name || ''
  );
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setSelectedPkg(initialPackageName || packages[0]?.name || '');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, initialPackageName, packages, onClose]);

  if (!isOpen) return null;

  function handleSendWhatsApp(e: React.FormEvent) {
    e.preventDefault();
    const cleanWa = whatsapp.replace(/\D/g, '').replace(/^0/, '62');
    const lines = [
      `Halo *${studioName}*, saya lihat portofolio & bio di Bukafoto dan ingin cek ketersediaan jadwal booking:`,
      clientName.trim() ? `• Nama: ${clientName.trim()}` : '',
      selectedPkg ? `• Paket: ${selectedPkg}` : '',
      eventDate ? `• Tanggal Acara: ${eventDate}` : '',
      location.trim() ? `• Lokasi / Kampus: ${location.trim()}` : '',
      note.trim() ? `• Catatan: ${note.trim()}` : '',
      '',
      'Apakah jadwal tersebut masih tersedia? Terima kasih!',
    ].filter((l) => l !== '');

    const url = cleanWa
      ? `https://wa.me/${cleanWa}?text=${encodeURIComponent(lines.join('\n'))}`
      : `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;

    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-[110] bg-[#04060A]/85 backdrop-blur-xl flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Form Cek Jadwal Booking"
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#0A0E16]/95 border border-white/15 shadow-[0_28px_80px_rgba(0,0,0,0.85)] overflow-hidden animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3"
          style={{ background: accent.softBg }}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" style={{ color: accent.primary }} />
            <span className="font-jakarta font-bold text-xs uppercase tracking-[0.18em] text-white">
              Cek Tanggal &amp; Booking
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup form booking"
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSendWhatsApp} className="p-5 flex flex-col gap-3.5">
          <label className="flex flex-col gap-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Nama Kamu *
            </span>
            <input
              type="text"
              required
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Contoh: Rania Putri"
              className="bg-white/[0.04] text-white placeholder:text-slate-500 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs font-jakarta focus:outline-none focus:border-white/40"
            />
          </label>

          {packages.length > 0 && (
            <label className="flex flex-col gap-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Pilih Paket
              </span>
              <select
                value={selectedPkg}
                onChange={(e) => setSelectedPkg(e.target.value)}
                className="bg-[#0B1220] text-white border border-white/15 rounded-xl px-3.5 py-2.5 text-xs font-jakarta focus:outline-none focus:border-white/40"
              >
                {(() => {
                  const groups = Array.from(
                    new Set(packages.map((p) => (p.category || '').trim() || 'Umum'))
                  );
                  if (groups.length <= 1) {
                    return packages.map((p) => (
                      <option key={p.id} value={`${p.name} (${p.price})`}>
                        {p.name} — {p.price}
                      </option>
                    ));
                  }
                  return groups.map((grp) => (
                    <optgroup key={grp} label={grp}>
                      {packages
                        .filter((p) => ((p.category || '').trim() || 'Umum') === grp)
                        .map((p) => (
                          <option
                            key={p.id}
                            value={`${grp} — ${p.name} (${p.price})`}
                          >
                            {p.name} — {p.price}
                          </option>
                        ))}
                    </optgroup>
                  ));
                })()}
                <option value="Custom / Konsultasi Dulu">
                  Custom / Konsultasi Dulu
                </option>
              </select>
            </label>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 inline-flex items-center gap-1">
                <Calendar className="w-3 h-3" /> Tanggal Acara *
              </span>
              <input
                type="date"
                required
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="bg-white/[0.04] text-white border border-white/15 rounded-xl px-3 py-2.5 text-xs font-jakarta [color-scheme:dark] focus:outline-none focus:border-white/40"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 inline-flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Lokasi / Kampus
              </span>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Cth: Banda Aceh / Studio"
                className="bg-white/[0.04] text-white placeholder:text-slate-500 border border-white/15 rounded-xl px-3 py-2.5 text-xs font-jakarta focus:outline-none focus:border-white/40"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Catatan Tambahan (Opsional)
            </span>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Cth: Sesi pagi jam 08.00 bersama keluarga 5 orang..."
              className="bg-white/[0.04] text-white placeholder:text-slate-500 border border-white/15 rounded-xl px-3.5 py-2 text-xs font-jakarta focus:outline-none focus:border-white/40"
            />
          </label>

          <button
            type="submit"
            className={`mt-1 w-full min-h-[46px] rounded-xl font-jakarta font-extrabold text-xs uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-all ${accent.solidBtn}`}
          >
            <MessageCircle className="w-4 h-4" />
            <span>Kirim Cek Jadwal ke WhatsApp</span>
          </button>
        </form>
      </div>
    </div>
  );
}
