const SYNCED_CLOUD_IDS_KEY = 'difotoin_cloud_synced_ids_v1';

function readSyncedIdSet(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(SYNCED_CLOUD_IDS_KEY);
    const parsed = raw ? (JSON.parse(raw) as string[]) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

export function isCloudIdSynced(id?: string | null): boolean {
  if (!id) return false;
  return readSyncedIdSet().has(id);
}

export function markCloudIdsSynced(ids: string[]): void {
  if (typeof window === 'undefined' || ids.length === 0) return;
  try {
    const set = readSyncedIdSet();
    ids.forEach((id) => id && set.add(id));
    window.localStorage.setItem(
      SYNCED_CLOUD_IDS_KEY,
      JSON.stringify(Array.from(set).slice(-500))
    );
  } catch {
    // ignore storage errors
  }
}

/**
 * Prevents restored cloud fetches from wiping rows created offline while Supabase
 * was paused, while still honoring deletions that occurred for previously synced rows.
 */
export async function mergeUnsyncedLocalRows<T extends { id: string }>(params: {
  cloudRows: T[];
  localRows: T[];
  getKey: (row: T) => string;
  shouldSkipUpload: (row: T) => boolean;
  uploadRow: (row: T) => Promise<T | null>;
  prependUploaded?: boolean;
}): Promise<T[]> {
  const { cloudRows, localRows, getKey, shouldSkipUpload, uploadRow, prependUploaded = false } = params;
  const syncedSet = readSyncedIdSet();
  const cloudKeys = new Set(cloudRows.map((r) => getKey(r).toLowerCase()));

  const uploaded: T[] = [];
  const syncedIdsBatch = cloudRows.map((r) => r.id);

  for (const row of localRows) {
    const key = getKey(row).toLowerCase();
    if (cloudKeys.has(key) || shouldSkipUpload(row) || syncedSet.has(row.id)) {
      continue;
    }
    const saved = await uploadRow(row);
    if (saved) {
      uploaded.push(saved);
      syncedIdsBatch.push(saved.id);
      cloudKeys.add(key);
    } else {
      uploaded.push(row);
    }
  }

  markCloudIdsSynced(syncedIdsBatch);
  return prependUploaded ? [...uploaded, ...cloudRows] : [...cloudRows, ...uploaded];
}
