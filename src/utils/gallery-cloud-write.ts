import type { SupabaseClient } from '@supabase/supabase-js';
import type { GalleryRecord } from '@/types/difotoin';

function waitMs(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function randomShortSuffix(): string {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  let out = '';
  for (let i = 0; i < 3; i++) {
    out += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return out;
}

async function attemptSaveGallery(
  supabase: SupabaseClient,
  candidate: GalleryRecord
): Promise<{ data: GalleryRecord | null; error?: string }> {
  // Check if slug already exists so we never try to overwrite an existing row's primary key `id`
  // (which triggers FK constraint errors with `selections.gallery_id` and causes long ?s= fallback links).
  const { data: existing, error: lookupErr } = await supabase
    .from('galleries')
    .select('id, studio_slug, owner_token')
    .ilike('slug', candidate.slug)
    .maybeSingle();

  if (lookupErr) {
    return { data: null, error: lookupErr.message };
  }

  if (existing) {
    const sameStudio =
      (existing.studio_slug || '').toLowerCase() ===
      (candidate.studio_slug || '').toLowerCase();

    if (sameStudio) {
      const updatePayload = {
        studio_name: candidate.studio_name,
        studio_whatsapp: candidate.studio_whatsapp,
        client_name: candidate.client_name,
        session_type: candidate.session_type,
        session_date: candidate.session_date,
        deadline_date: candidate.deadline_date,
        gdrive_folder_url: candidate.gdrive_folder_url,
        gdrive_folder_id: candidate.gdrive_folder_id,
        selection_quota: candidate.selection_quota,
        owner_token: candidate.owner_token || existing.owner_token,
        album_pin: candidate.album_pin,
        watermark_enabled: candidate.watermark_enabled,
      };
      const { data, error } = await supabase
        .from('galleries')
        .update(updatePayload)
        .eq('id', existing.id)
        .select('*')
        .single();
      return { data: (data as GalleryRecord) || null, error: error?.message };
    }

    // Different studio used the same client slug: append short 3-char suffix to keep URL short & unique.
    const uniqueSlug = `${candidate.slug.slice(0, 28)}-${randomShortSuffix()}`;
    const deduped: GalleryRecord = { ...candidate, slug: uniqueSlug };
    const { data, error } = await supabase
      .from('galleries')
      .insert(deduped)
      .select('*')
      .single();
    return { data: (data as GalleryRecord) || null, error: error?.message };
  }

  const { data, error } = await supabase
    .from('galleries')
    .insert(candidate)
    .select('*')
    .single();
  return { data: (data as GalleryRecord) || null, error: error?.message };
}

/**
 * Reliably saves a gallery to Supabase with FK-safe slug updates, cross-studio deduplication,
 * and automatic retry on transient network glitches so client links always stay short.
 */
export async function saveGalleryReliablyToSupabase(
  supabase: SupabaseClient,
  candidate: GalleryRecord
): Promise<{ data: GalleryRecord | null; error?: string }> {
  let lastError: string | undefined;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await attemptSaveGallery(supabase, candidate);
      if (res.data) return { data: res.data };
      lastError = res.error;
    } catch (err) {
      lastError =
        err instanceof Error
          ? err.message
          : 'Database cloud Supabase tidak terjangkau.';
    }
    if (attempt === 0) await waitMs(450);
  }
  return { data: null, error: lastError || 'Gagal menulis ke database Supabase.' };
}
