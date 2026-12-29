import type { Metadata } from 'next';
import BioPublicPageClient from '@/components/bio/BioPublicPageClient';

interface StudioBioRouteProps {
  params: {
    studio_slug: string;
  };
}

export async function generateMetadata({
  params,
}: StudioBioRouteProps): Promise<Metadata> {
  const studio = decodeURIComponent(params.studio_slug || 'studio');
  const display = studio.replace(/-/g, ' ');
  return {
    title: `${display} — Bio, Portofolio & Booking | BUKAFOTO`,
    description: `Lihat karya pilihan, pricelist paket foto, dan cek jadwal booking ${display} di Bukafoto.`,
  };
}

export default function StudioBioPage({ params }: StudioBioRouteProps) {
  return <BioPublicPageClient studioSlug={params.studio_slug} />;
}
