import type { GalleryRecord } from '@/types/difotoin';

export const SEED_GALLERY_IDS = new Set([
  '11111111-1111-4111-8111-111111111111',
  '22222222-2222-4222-8222-222222222222',
  '33333333-3333-4333-8333-333333333333',
]);

export function isSeedGalleryId(id?: string | null): boolean {
  return Boolean(id && SEED_GALLERY_IDS.has(id));
}

interface CompactSharePayload {
  c: string;
  sn: string;
  ss: string;
  wa?: string;
  g: string;
  q: number;
  d: string;
  st?: string;
  w?: number;
  p?: string | null;
  o: string;
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(token: string): string {
  const padded = token.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((token.length + 3) % 4);
  const bin = atob(padded);
  const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function encodeGalleryShareToken(gallery: GalleryRecord): string {
  const payload: CompactSharePayload = {
    c: gallery.client_name,
    sn: gallery.studio_name,
    ss: gallery.studio_slug,
    wa: gallery.studio_whatsapp || '',
    g: gallery.gdrive_folder_id,
    q: gallery.selection_quota || 50,
    d: gallery.deadline_date,
    st: gallery.session_type,
    w: gallery.watermark_enabled ? 1 : 0,
    p: gallery.album_pin || null,
    o: gallery.owner_token,
  };
  return toBase64Url(JSON.stringify(payload));
}

export function decodeGalleryShareToken(
  token: string | null | undefined,
  slug: string,
  studioSlugOverride?: string
): GalleryRecord | null {
  if (!token || !token.trim()) return null;
  try {
    const parsed = JSON.parse(fromBase64Url(token.trim())) as CompactSharePayload;
    if (!parsed?.g || !parsed?.c) return null;
    const cleanStudio = studioSlugOverride?.trim() || parsed.ss || 'zeevisual';
    return {
      id: `shared-${slug}-${parsed.g.slice(0, 12)}`,
      order_code: '#BKFT',
      studio_slug: cleanStudio,
      studio_name: parsed.sn || cleanStudio,
      studio_whatsapp: parsed.wa || '',
      client_name: parsed.c,
      slug,
      session_type: parsed.st || 'Photo Session',
      session_date: '',
      deadline_date: parsed.d || '',
      gdrive_folder_url: `https://drive.google.com/drive/folders/${parsed.g}`,
      gdrive_folder_id: parsed.g,
      selection_quota: Number(parsed.q) || 50,
      owner_token: parsed.o || 'sharedtoken12',
      cover_photo_id: 'photo-01',
      album_pin: parsed.p || null,
      hidden_photo_ids: ['__GUEST_CURATED__'],
      is_locked: false,
      watermark_enabled: parsed.w === 1,
      created_at: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function buildPortableClientUrls(params: {
  baseUrl: string;
  studioSlug: string;
  clientSlug: string;
  ownerToken: string;
  includeFallbackToken: boolean;
  galleryForFallback?: GalleryRecord | null;
}): { proofingUrl: string; albumOwnerUrl: string } {
  const {
    baseUrl,
    studioSlug,
    clientSlug,
    ownerToken,
    includeFallbackToken,
    galleryForFallback,
  } = params;
  const token =
    includeFallbackToken && galleryForFallback?.gdrive_folder_id
      ? encodeGalleryShareToken(galleryForFallback)
      : null;
  const sQuery = token ? `?s=${encodeURIComponent(token)}` : '';
  const sAmp = token ? `&s=${encodeURIComponent(token)}` : '';
  return {
    proofingUrl: `${baseUrl}/${studioSlug}/${clientSlug}${sQuery}`,
    albumOwnerUrl: `${baseUrl}/${clientSlug}?t=${ownerToken}${sAmp}`,
  };
}
