import { StudioBioProfile } from '@/types/studio-bio';

export function createDefaultStudioBio(params: {
  studio_slug: string;
  studio_name?: string;
  whatsapp?: string;
}): StudioBioProfile {
  const cleanSlug = params.studio_slug.trim().toLowerCase() || 'studio';
  const name = params.studio_name?.trim() || cleanSlug;
  const cleanWa = (params.whatsapp || '').replace(/\D/g, '').replace(/^0/, '62');

  return {
    studio_slug: cleanSlug,
    display_name: name,
    handle: `@${cleanSlug.replace(/-/g, '_')}`,
    tagline: 'Moment Told Visually • Fotografi Natural & Editorial',
    location: 'Indonesia',
    about_title: `Halo, kami ${name}.`,
    about_text:
      `${name} mengabadikan momen terbaik dengan cahaya alami dan sentuhan editorial yang jujur. Setelah sesi pemotretan, kamu bisa memilih foto favorit langsung dari galeri online Bukafoto — tanpa screenshot, tanpa ribet mencatat nomor file.`,
    avatar_url: '',
    cover_url: '/hero-album/model-1.jpg',
    whatsapp: cleanWa,
    instagram_url: '',
    tiktok_url: '',
    website_url: '',
    booking_email: '',
    accent_theme: 'cyan',
    is_published: true,
    verified_badge: true,
    drive_portfolio_url: '',
    stats: [
      { value: '120+', label: 'Sesi Selesai' },
      { value: '48 Jam', label: 'Estimasi Edit' },
      { value: '5.0★', label: 'Rating Klien' },
    ],
    custom_links: [],
    packages: [
      {
        id: 'pkg-wisuda-solo',
        category: 'Wisuda',
        name: 'Solo / Personal',
        price: 'Rp 350rb',
        badge: 'Hemat',
        duration: '60 Menit',
        description: 'Cocok untuk wisuda personal, portrait kampus, atau foto profil profesional.',
        features: ['1 Lokasi Outdoor/Kampus', '15 Foto Edit Premium', 'Semua File Asli Google Drive', 'Pilih Foto Online via Bukafoto'],
      },
      {
        id: 'pkg-wisuda-couple',
        category: 'Wisuda',
        name: 'Couple / Bestie',
        price: 'Rp 550rb',
        badge: 'Favorit',
        duration: '90 Menit',
        description: 'Sesi santai berdua atau bersama sahabat dengan arahan pose natural.',
        features: ['1–2 Spot Foto Pilihan', '30 Foto Edit Premium', 'Album Digital 3D Bukafoto', 'Bebas Atur PIN Tamu'],
        isPopular: true,
      },
      {
        id: 'pkg-wisuda-family',
        category: 'Wisuda',
        name: 'Family / Group',
        price: 'Rp 850rb',
        badge: 'Lengkap',
        duration: '120 Menit',
        description: 'Momen lengkap bersama keluarga besar dan rombongan wisuda.',
        features: ['Unlimited Orang / Grup', '50 Foto Edit Premium', 'Album Digital 3D & Unduh HD', 'Prioritas Pengiriman'],
      },
      {
        id: 'pkg-wedding-akad',
        category: 'Wedding',
        name: 'Intimate Akad',
        price: 'Rp 2.5jt',
        badge: 'Akad Only',
        duration: '4 Jam',
        description: 'Liputan sakral prosesi akad nikah dengan sentuhan editorial natural.',
        features: ['1 Fotografer Utama', '80 Foto Edit Premium', 'Semua File Asli Google Drive', 'Album Digital 3D Bukafoto'],
      },
      {
        id: 'pkg-wedding-full',
        category: 'Wedding',
        name: 'Full Day Wedding',
        price: 'Rp 4.5jt',
        badge: 'Terlaris',
        duration: '8 Jam',
        description: 'Dokumentasi lengkap dari persiapan, akad, hingga resepsi selesai.',
        features: ['2 Fotografer + Asisten', '150+ Foto Edit Premium', 'Sneak Peek 24 Jam', 'Album Digital 3D & Cetak Eksklusif'],
        isPopular: true,
      },
    ],
    testimonials: [
      {
        id: 'test-1',
        clientName: 'Rania & Tim',
        sessionLabel: 'Sesi Wisuda',
        quote: 'Hasil fotonya hangat dan natural banget! Pilih foto lewat Bukafoto juga super gampang, gak perlu screenshot satu-satu.',
      },
      {
        id: 'test-2',
        clientName: 'Dinda & Arif',
        sessionLabel: 'Pre-Wedding',
        quote: 'Komunikasinya cepat, diarahkan pose dengan nyaman, dan album digital 3D-nya bikin keluarga langsung jatuh cinta.',
      },
    ],
    portfolio: [
      {
        id: 'demo-p1',
        title: 'Crimson Veil Silhouette',
        category: 'Portrait',
        imageUrl: '/hero-album/model-1.jpg',
        aspectRatio: 'portrait',
        featured: true,
        source: 'url',
      },
      {
        id: 'demo-p2',
        title: 'Starburst Night Frame',
        category: 'Wisuda',
        imageUrl: '/hero-album/model-2.jpg',
        aspectRatio: 'portrait',
        source: 'url',
      },
      {
        id: 'demo-p3',
        title: 'Terracotta Wall Session',
        category: 'Wisuda',
        imageUrl: '/hero-album/model-3.jpg',
        aspectRatio: 'portrait',
        source: 'url',
      },
      {
        id: 'demo-p4',
        title: 'Sunlit Campus Portrait',
        category: 'Wisuda',
        imageUrl: '/hero-album/model-4.jpg',
        aspectRatio: 'portrait',
        source: 'url',
      },
      {
        id: 'demo-p5',
        title: 'Grand Chandelier Hall',
        category: 'Wisuda',
        imageUrl: '/hero-album/model-5.jpg',
        aspectRatio: 'portrait',
        source: 'url',
      },
      {
        id: 'demo-p6',
        title: 'Archway Sapphire Kebaya',
        category: 'Wisuda',
        imageUrl: '/hero-album/model-6.jpg',
        aspectRatio: 'portrait',
        source: 'url',
      },
    ],
    updated_at: new Date().toISOString(),
  };
}
