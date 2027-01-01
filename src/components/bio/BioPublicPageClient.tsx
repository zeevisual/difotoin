'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Loader2, MessageCircle, Share2 } from 'lucide-react';
import {
  BIO_ACCENT_STYLES,
  BioAccentTheme,
  BioPortfolioItem,
  StudioBioProfile,
} from '@/types/studio-bio';
import {
  fetchStudioBio,
  fetchStudioSubscriptionBySlug,
} from '@/services/studio-bio-service';
import BukafotoLogoMark from '@/components/BukafotoLogoMark';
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
      const { profile: loaded, isDefault } = await fetchStudioBio(studioSlug, {
        studio_name: sub?.studio_name || studioSlug,
        whatsapp: sub?.whatsapp_number || '',
      });
      if (!active) return;

      let resolvedTheme: BioAccentTheme = loaded.accent_theme || 'cyan';
      if (isDefault && typeof window !== 'undefined') {
        try {
          const savedSiteTheme = window.localStorage.getItem(
            'bukafoto_color_theme_v1'
          ) as BioAccentTheme | null;
          if (savedSiteTheme && savedSiteTheme in BIO_ACCENT_STYLES) {
            resolvedTheme = savedSiteTheme;
          }
        } catch {
          // ignore storage access errors
        }
      }
      setProfile({ ...loaded, accent_theme: resolvedTheme });
      setIsLoading(false);
    }
    void load();
    return () => {
      active = false;
    };
  }, [studioSlug]);

  useEffect(() => {
    if (!profile || typeof document === 'undefined') return;
    const html = document.documentElement;
    const prevTheme = html.getAttribute('data-theme');
    const theme = profile.accent_theme || 'cyan';
    if (theme === 'cyan') {
      html.removeAttribute('data-theme');
    } else {
      html.setAttribute('data-theme', theme);
    }
    return () => {
      if (prevTheme) html.setAttribute('data-theme', prevTheme);
      else html.removeAttribute('data-theme');
    };
  }, [profile]);

  if (isLoading || !profile) {
    return (
      <div className="min-h-screen bg-transparent flex items-center justify-center text-slate-300 font-jakarta text-xs gap-2">
        <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
        <span>Membuka portofolio studio...</span>
      </div>
    );
  }

  const accent = BIO_ACCENT_STYLES[profile.accent_theme] || BIO_ACCENT_STYLES.cyan;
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
    <div className="min-h-screen bg-transparent text-slate-100 flex flex-col relative pb-24 md:pb-0">
      {/* Calm Single-Line Glass Header */}
      <header className="fixed top-0 inset-x-0 z-50 glass-header">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 min-w-0">
            <BukafotoLogoMark className="w-6 h-6 shrink-0" />
            <span className="font-jakarta font-semibold text-base text-white tracking-[-0.01em] truncate">
              {profile.display_name}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6 font-jakarta text-sm text-slate-400">
            <a href="#karya" className="hover:text-white transition-colors whitespace-nowrap">Karya</a>
            {profile.packages.length > 0 && (
              <a href="#paket" className="hover:text-white transition-colors whitespace-nowrap">Pricelist</a>
            )}
            <a href="#tentang" className="hover:text-white transition-colors whitespace-nowrap">Tentang</a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              aria-label="Bagikan link bio"
              className="btn-futuristic h-9 px-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 inline-flex items-center gap-1.5 text-xs font-jakarta font-medium text-slate-200 whitespace-nowrap"
            >
              <Share2 className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.5} />
              <span className="hidden sm:inline">{copiedBio ? 'Tersalin' : 'Bagikan'}</span>
            </button>
            <button
              type="button"
              onClick={() => openBooking()}
              className={`btn-futuristic h-9 px-4 rounded-lg font-jakarta font-medium text-sm whitespace-nowrap ${accent.solidBtn}`}
            >
              Booking
            </button>
          </div>
        </div>
      </header>

      <BioPublicHero
        profile={profile}
        onOpenBooking={() => openBooking()}
        onOpenLightbox={(items, idx) => { setLbItems(items); setLbIndex(idx); }}
      />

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

      <footer className="py-10 px-6 border-t border-white/[0.08] text-center flex flex-col items-center gap-2 text-xs text-slate-400 font-jakarta">
        <span className="text-slate-300">
          © {new Date().getFullYear()} {profile.display_name}
        </span>
        <Link href="/" className="text-xs text-slate-400 hover:text-slate-200 transition-colors">
          Dibuat dengan <span className="text-slate-200 font-medium">Bukafoto</span>
        </Link>
      </footer>

      {/* Mobile Bottom Dock */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#050811]/95 backdrop-blur-md border-t border-white/10 px-4 py-3 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => openBooking()}
          className={`flex-1 h-11 rounded-lg font-jakarta font-medium text-sm ${accent.solidBtn}`}
        >
          Cek tanggal &amp; booking
        </button>
        <a
          href={directWaUrl}
          target={cleanWa ? '_blank' : undefined}
          rel={cleanWa ? 'noopener noreferrer' : undefined}
          aria-label="Chat WhatsApp"
          className="w-11 h-11 rounded-lg bg-white/[0.08] border border-white/10 flex items-center justify-center shrink-0 text-slate-200"
        >
          <MessageCircle className="w-5 h-5" strokeWidth={1.5} />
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
