export interface BioPortfolioItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  fullResUrl?: string;
  aspectRatio: 'portrait' | 'landscape' | 'square';
  featured?: boolean;
  source: 'upload' | 'drive' | 'url';
}

export interface BioPackageItem {
  id: string;
  category?: string;
  name: string;
  price: string;
  badge?: string;
  duration?: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface BioCustomLink {
  id: string;
  label: string;
  subtitle?: string;
  url: string;
  icon: 'instagram' | 'tiktok' | 'whatsapp' | 'globe' | 'camera' | 'calendar' | 'map';
}

export interface BioTestimonial {
  id: string;
  clientName: string;
  sessionLabel: string;
  quote: string;
}

export interface BioStatItem {
  value: string;
  label: string;
}

export type BioAccentTheme = 'gold' | 'cyan' | 'emerald' | 'rose' | 'violet';

export interface StudioBioProfile {
  studio_slug: string;
  display_name: string;
  handle: string;
  tagline: string;
  location: string;
  about_title: string;
  about_text: string;
  avatar_url: string;
  cover_url: string;
  whatsapp: string;
  instagram_url: string;
  tiktok_url: string;
  website_url: string;
  booking_email: string;
  accent_theme: BioAccentTheme;
  is_published: boolean;
  verified_badge: boolean;
  drive_portfolio_url: string;
  stats: BioStatItem[];
  custom_links: BioCustomLink[];
  packages: BioPackageItem[];
  testimonials: BioTestimonial[];
  portfolio: BioPortfolioItem[];
  updated_at: string;
}

export const BIO_SLUG_PREFIX = '__bio__-';
export const MAX_DIRECT_UPLOAD_PHOTOS = 18;
export const BIO_CATEGORY_PRESETS = [
  'Wisuda',
  'Pre-Wedding',
  'Wedding',
  'Portrait',
  'Keluarga',
  'Event',
  'Studio',
];

export const BIO_ACCENT_STYLES: Record<
  BioAccentTheme,
  {
    label: string;
    primary: string;
    glow: string;
    softBg: string;
    border: string;
    text: string;
    solidBtn: string;
  }
> = {
  gold: {
    label: 'Editorial Gold',
    primary: '#E5BE73',
    glow: 'rgba(229, 190, 115, 0.25)',
    softBg: 'rgba(229, 190, 115, 0.12)',
    border: 'rgba(229, 190, 115, 0.4)',
    text: '#F3D69B',
    solidBtn: 'bg-[#E5BE73] hover:bg-[#f0cf8d] text-[#14110B]',
  },
  cyan: {
    label: 'Cosmic Cyan',
    primary: '#22D3EE',
    glow: 'rgba(34, 211, 238, 0.28)',
    softBg: 'rgba(34, 211, 238, 0.12)',
    border: 'rgba(34, 211, 238, 0.4)',
    text: '#67E8F9',
    solidBtn: 'bg-cyan-400 hover:bg-cyan-300 text-slate-950',
  },
  emerald: {
    label: 'Emerald Aurora',
    primary: '#34D399',
    glow: 'rgba(52, 211, 153, 0.26)',
    softBg: 'rgba(52, 211, 153, 0.12)',
    border: 'rgba(52, 211, 153, 0.4)',
    text: '#6EE7B7',
    solidBtn: 'bg-emerald-400 hover:bg-emerald-300 text-slate-950',
  },
  rose: {
    label: 'Rose Velvet',
    primary: '#FB7185',
    glow: 'rgba(251, 113, 133, 0.26)',
    softBg: 'rgba(251, 113, 133, 0.12)',
    border: 'rgba(251, 113, 133, 0.4)',
    text: '#FDA4AF',
    solidBtn: 'bg-rose-400 hover:bg-rose-300 text-slate-950',
  },
  violet: {
    label: 'Violet Nebula',
    primary: '#A78BFA',
    glow: 'rgba(167, 139, 250, 0.28)',
    softBg: 'rgba(167, 139, 250, 0.12)',
    border: 'rgba(167, 139, 250, 0.4)',
    text: '#C4B5FD',
    solidBtn: 'bg-violet-400 hover:bg-violet-300 text-slate-950',
  },
};
