import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'BUKAFOTO — Digital Album & Pilih Foto Klien',
    short_name: 'BUKAFOTO',
    description:
      'Platform digital album dan pilih foto klien langsung dari Google Drive untuk studio fotografi.',
    start_url: '/',
    display: 'standalone',
    background_color: '#05070B',
    theme_color: '#05070B',
    icons: [
      {
        src: '/favicon-48.png',
        sizes: '48x48',
        type: 'image/png',
      },
      {
        src: '/favicon-96.png',
        sizes: '96x96',
        type: 'image/png',
      },
      {
        src: '/favicon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/logo-bukafoto-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
