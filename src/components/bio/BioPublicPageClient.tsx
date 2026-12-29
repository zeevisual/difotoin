'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Loader2,
  MessageCircle,
  Share2,
  Sparkles,
} from 'lucide-react';
import {
  BIO_ACCENT_STYLES,
  BioPortfolioItem,
  StudioBioProfile,
} from '@/types/studio-bio';
import {
  fetchStudioBio,
  fetchStudioSubscriptionBySlug,
} from '@/services/studio-bio-service';
import BioPublicHero from '@/components/bio/BioPublicHero';
import BioPublicGallery from '@/components/bio/BioPublicGallery';
import BioPublicSections from '@/components/bio/BioPublicSections';
import BioPublicLightbox from '@/components/bio/BioPublicLightbox';
import BioPublicBookingModal from '@/components/bio/BioPublicBookingModal';

interface BioPublicPageClientProps {
  studioSlug: string;
}

export default function BioPublicPageClient({
  studioSlug,
}: BioPublicPageClientProps) {
  const [profile, setProfile] = useState<StudioBioProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedBio, setCopiedBio] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPkgName, setBookingPkgName] = useState('');

  const [lbItems, setLbItems] = useState<BioPortfolioItem[]>([]);
  const [lbIndex, setLbIndex] = useState<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    let active = true;
    async function load() {
      setIsLoading(true);
      const sub = await fetchStudioSubscriptionBySlug(studioSlug);
      const { profile: loaded } = await fetchStudioBio(studioSlug, {
        studio_name: sub?.studio_name || studioSlug,
        whatsapp: sub?.whatsapp_number || '',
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
  }, [studioSlug]);

  if (isLoading || !profile) {
    return (
      <div className="min-h-screen bg-[#06090F] flex items-center justify-center text-slate-300 font-jakarta text-xs gap-2">
        <Loader2 className="w-4 h-4 animate-spin text-amber-300" />
        <span>Membuka bio &amp; portofolio...</span>
      </div>
    );
  }

  const accent = BIO_ACCENT_STYLES[profile.accent_theme] || BIO_ACCENT_STYLES.gold;
  const cleanWa = profile.whatsapp.replace(/\D/g, '').replace(/^0/, '62');
  const directWaUrl = cleanWa
    ? `https://wa.me/${cleanWa}?text=${encodeURIComponent(
        `Halo ${profile.display_name}, saya lihat portofolio di Bukafoto dan ingin tanya jadwal foto.`
      )}`
    : '#booking';

  function openBooking(pkgLabel = '') {
    setBookingPkgName(pkgLabel);
    setBookingOpen(true);
  }

  async function handleShare() {
    if (typeof window === 'undefined') return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedBio(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedBio(false), 2000);
    } catch {
      setCopiedBio(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#05070B] text-slate-100 flex flex-col relative pb-24 md:pb-0">
      <header className="fixed top-0 inset-x-0 z-50 bg-[#05070B]/70 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 md:px-10 h-14 md:h-16 flex items-center justify-between gap-3">
          <a href="#top" className="font-fraunces font-semibold text-base sm:text-lg text-white tracking-tight truncate">
            {profile.display_name}
          </a>
          <nav className="hidden md:flex items-center gap-7 font-jakarta text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">
            <a href="#karya" className="hover:text-white transition-colors">Karya</a>
            {profile.packages.length > 0 && (
              <a href="#paket" className="hover:text-white transition-colors">Pricelist</a>
            )}
            <a href="#tentang" className="hover:text-white transition-colors">Tentang</a>
          </nav>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              aria-label="Bagikan link bio"
              className="h-9 px-3 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 inline-flex items-center gap-1.5 text-[11px] font-jakarta font-semibold text-slate-200"
            >
              <Share2 className="w-3.5 h-3.5" style={{ color: accent.primary }} />
              <span className="hidden sm:inline">{copiedBio ? 'Tersalin!' : 'Bagikan'}</span>
            </button>
            <button
              type="button"
              onClick={() => openBooking()}
              className={`h-9 px-4 rounded-full font-jakarta font-bold text-[11px] uppercase tracking-[0.14em] ${accent.solidBtn}`}
            >
              Booking
            </button>
          </div>
        </div>
      </header>

      <BioPublicHero profile={profile} onOpenBooking={() => openBooking()} />

      <BioPublicGallery
        items={profile.portfolio}
        accentTheme={profile.accent_theme}
        onOpenLightbox={(items, idx) => { setLbItems(items); setLbIndex(idx); }}
      />

      <BioPublicSections
        profile={profile}
        directWaUrl={directWaUrl}
        cleanWa={cleanWa}
        onOpenBooking={openBooking}
      />

      <footer className="py-10 px-5 border-t border-white/10 text-center flex flex-col items-center gap-2.5 text-xs text-slate-400 font-jakarta">
        <span className="text-slate-300">© {new Date().getFullYear()} {profile.display_name}</span>
        <Link href="/" className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] text-slate-300 hover:text-white">
          <Sparkles className="w-3 h-3" style={{ color: accent.primary }} />
          <span>Dibuat dengan <strong>BUKAFOTO</strong></span>
        </Link>
      </footer>

      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#05070B]/92 backdrop-blur-xl border-t border-white/10 px-4 py-3 flex items-center gap-2.5">
        <button type="button" onClick={() => openBooking()} className={`flex-1 min-h-[44px] rounded-full font-jakarta font-extrabold text-xs uppercase tracking-[0.12em] ${accent.solidBtn}`}>
          Cek Tanggal &amp; Booking
        </button>
        <a href={directWaUrl} target={cleanWa ? '_blank' : undefined} rel={cleanWa ? 'noopener noreferrer' : undefined} aria-label="Chat WhatsApp" className="w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0" style={{ color: accent.primary }}>
          <MessageCircle className="w-5 h-5" />
        </a>
      </div>

      <BioPublicLightbox
        items={lbItems}
        activeIndex={lbIndex}
        accentTheme={profile.accent_theme}
        onClose={() => setLbIndex(null)}
        onChangeIndex={setLbIndex}
        onBookClick={() => openBooking()}
      />

      <BioPublicBookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        studioName={profile.display_name}
        whatsapp={profile.whatsapp}
        accentTheme={profile.accent_theme}
        packages={profile.packages}
        initialPackageName={bookingPkgName}
      />
    </div>
  );
}
