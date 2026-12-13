import type { Metadata } from 'next';
import { Anton, Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import SpaceBackdrop from '@/components/SpaceBackdrop';
import FuturisticCursor from '@/components/FuturisticCursor';
import ThemeSwitcher from '@/components/ThemeSwitcher';
import ZeevisualWatermark from '@/components/ZeevisualWatermark';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL?.startsWith('http')
    ? process.env.NEXT_PUBLIC_BASE_URL
    : 'https://bukafoto.my.id';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'BUKAFOTO',
  alternates: {
    canonical: '/',
  },
  keywords: [
    'Bukafoto',
    'Digital Album',
    'Album Digital Online',
    'Pilih Foto Klien',
    'Galeri Foto Google Drive',
    'Zeevisual',
    'bukafoto.my.id',
  ],
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'kih2mj3knG1LclUYiqpbVG5nbVzKqOGAJ54MbQZHHOE',
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'BUKAFOTO',
    title: 'BUKAFOTO — Digital Album & Pilih Foto Klien',
    description:
      'Platform digital album dan pilih foto klien langsung dari Google Drive. Bagikan galeri online ke keluarga, pilih foto favorit untuk edit, dan kirim daftar file rapi ke WhatsApp fotografer.',
    locale: 'id_ID',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-48.png', type: 'image/png', sizes: '48x48' },
      { url: '/favicon-96.png', type: 'image/png', sizes: '96x96' },
      { url: '/favicon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/logo-bukafoto.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  title: 'BUKAFOTO — Digital Album & Pilih Foto Klien',
  description:
    'Platform digital album dan pilih foto klien langsung dari Google Drive. Bagikan galeri online ke keluarga, pilih foto favorit untuk edit, dan kirim daftar file rapi ke WhatsApp fotografer.',
};

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'BUKAFOTO',
      url: SITE_URL,
      logo: `${SITE_URL}/logo-bukafoto-512.png`,
    },
    {
      '@type': 'WebSite',
      name: 'BUKAFOTO',
      alternateName: 'Bukafoto Digital Album',
      url: SITE_URL,
      inLanguage: 'id-ID',
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${anton.variable} ${fraunces.variable} ${jakarta.variable}`}
    >
      <head>
        <link
          rel="preconnect"
          href="https://lh3.googleusercontent.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://drive.google.com" />
      </head>
      <body className="futuristic-canvas text-slate-100 font-jakarta antialiased min-h-screen flex flex-col relative">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <SpaceBackdrop />
        <FuturisticCursor />
        <div className="relative z-10 min-h-screen flex flex-col">
          {children}
        </div>
        <ThemeSwitcher />
        <ZeevisualWatermark />
      </body>
    </html>
  );
}
