import {
  BIO_SLUG_PREFIX,
  StudioBioProfile,
} from '@/types/studio-bio';
import { StudioSubscription } from '@/types/difotoin';
import { supabase } from '@/lib/supabase';
import { createDefaultStudioBio } from '@/utils/studio-bio-defaults';

export { createDefaultStudioBio };

const BIO_LOCAL_PREFIX = 'bukafoto_studio_bio_v1_';
const BIO_RECORD_MARKER = '__BUKAFOTO_BIO_JSON_V1__';

export function getBioRecordSlug(studioSlug: string): string {
  return `${BIO_SLUG_PREFIX}${studioSlug.trim().toLowerCase()}`;
}

export function isBioRecordSlug(slug?: string | null): boolean {
  return Boolean(slug && slug.toLowerCase().startsWith(BIO_SLUG_PREFIX));
}

function saveLocalBio(profile: StudioBioProfile): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      `${BIO_LOCAL_PREFIX}${profile.studio_slug.toLowerCase()}`,
      JSON.stringify(profile)
    );
  } catch {
    // ignore storage quota errors
  }
}

function loadLocalBio(studioSlug: string): StudioBioProfile | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(
      `${BIO_LOCAL_PREFIX}${studioSlug.trim().toLowerCase()}`
    );
    return raw ? (JSON.parse(raw) as StudioBioProfile) : null;
  } catch {
    return null;
  }
}

function parseBioPayloadFromRow(hiddenIds?: string[] | null): StudioBioProfile | null {
  if (!Array.isArray(hiddenIds) || hiddenIds.length < 2) return null;
  if (hiddenIds[0] !== BIO_RECORD_MARKER) return null;
  try {
    return JSON.parse(hiddenIds[1]) as StudioBioProfile;
  } catch {
    return null;
  }
}

export async function fetchStudioSubscriptionBySlug(
  studioSlug: string
): Promise<StudioSubscription | null> {
  const clean = studioSlug.trim().toLowerCase();
  if (!clean || !supabase) return null;
  try {
    const { data, error } = await supabase
      .from('studio_subscriptions')
      .select('*')
      .ilike('studio_slug', clean)
      .maybeSingle();
    if (!error && data) return data as StudioSubscription;
  } catch {
    // ignore network error
  }
  return null;
}

export async function fetchStudioBio(
  studioSlug: string,
  fallbackMeta?: { studio_name?: string; whatsapp?: string }
): Promise<{ profile: StudioBioProfile; isDefault: boolean }> {
  const cleanSlug = studioSlug.trim().toLowerCase();
  const bioSlug = getBioRecordSlug(cleanSlug);

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('galleries')
        .select('hidden_photo_ids')
        .eq('slug', bioSlug)
        .maybeSingle();

      if (!error && data) {
        const parsed = parseBioPayloadFromRow(data.hidden_photo_ids);
        if (parsed) {
          saveLocalBio(parsed);
          return { profile: parsed, isDefault: false };
        }
      }
    } catch {
      // fall through to local cache
    }
  }

  const local = loadLocalBio(cleanSlug);
  if (local) return { profile: local, isDefault: false };

  return {
    profile: createDefaultStudioBio({
      studio_slug: cleanSlug,
      studio_name: fallbackMeta?.studio_name,
      whatsapp: fallbackMeta?.whatsapp,
    }),
    isDefault: true,
  };
}

export async function saveStudioBio(
  profile: StudioBioProfile
): Promise<{ ok: boolean; cloudSynced: boolean; error?: string; profile: StudioBioProfile }> {
  const cleanSlug = profile.studio_slug.trim().toLowerCase();
  const normalized: StudioBioProfile = {
    ...profile,
    studio_slug: cleanSlug,
    updated_at: new Date().toISOString(),
  };

  saveLocalBio(normalized);

  if (!supabase) {
    return {
      ok: true,
      cloudSynced: false,
      error: 'Database cloud belum terhubung; tersimpan di perangkat ini.',
      profile: normalized,
    };
  }

  const bioSlug = getBioRecordSlug(cleanSlug);
  const encodedPayload = [BIO_RECORD_MARKER, JSON.stringify(normalized)];

  try {
    const { data: existing } = await supabase
      .from('galleries')
      .select('id')
      .eq('slug', bioSlug)
      .maybeSingle();

    if (existing?.id) {
      const { error } = await supabase
        .from('galleries')
        .update({
          studio_name: normalized.display_name,
          studio_whatsapp: normalized.whatsapp,
          client_name: `${normalized.display_name} Bio`,
          gdrive_folder_url: normalized.drive_portfolio_url || 'bio://portfolio',
          gdrive_folder_id: 'bio-portfolio',
          hidden_photo_ids: encodedPayload,
        })
        .eq('id', existing.id);

      if (error) {
        return { ok: false, cloudSynced: false, error: error.message, profile: normalized };
      }
      return { ok: true, cloudSynced: true, profile: normalized };
    }

    const { error } = await supabase.from('galleries').insert({
      order_code: '#BIO',
      studio_slug: cleanSlug,
      studio_name: normalized.display_name,
      studio_whatsapp: normalized.whatsapp,
      client_name: `${normalized.display_name} Bio`,
      slug: bioSlug,
      session_type: 'Studio Bio & Portfolio',
      session_date: '',
      deadline_date: '',
      gdrive_folder_url: normalized.drive_portfolio_url || 'bio://portfolio',
      gdrive_folder_id: 'bio-portfolio',
      selection_quota: 1,
      owner_token: 'biostore8',
      cover_photo_id: null,
      album_pin: null,
      hidden_photo_ids: encodedPayload,
      is_locked: true,
      watermark_enabled: false,
    });

    if (error) {
      return { ok: false, cloudSynced: false, error: error.message, profile: normalized };
    }
    return { ok: true, cloudSynced: true, profile: normalized };
  } catch (err) {
    return {
      ok: false,
      cloudSynced: false,
      error: err instanceof Error ? err.message : 'Gagal menyimpan bio ke cloud.',
      profile: normalized,
    };
  }
}
