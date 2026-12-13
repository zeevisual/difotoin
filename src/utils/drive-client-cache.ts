import type { DrivePhoto } from '@/types/difotoin';

const CACHE_PREFIX = 'bkft_drive_cache_v2_';
const CACHE_TTL_MS = 5 * 60 * 1000;

interface CachedDriveEntry {
  savedAt: number;
  photos: DrivePhoto[];
}

const inflightRequests = new Map<string, Promise<DrivePhoto[]>>();

export function readCachedDrivePhotos(folderId: string): DrivePhoto[] | null {
  if (typeof window === 'undefined' || !folderId) return null;
  try {
    const raw = window.sessionStorage.getItem(`${CACHE_PREFIX}${folderId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedDriveEntry;
    if (!Array.isArray(parsed?.photos) || Date.now() - parsed.savedAt > CACHE_TTL_MS) {
      return null;
    }
    return parsed.photos;
  } catch {
    return null;
  }
}

export function writeCachedDrivePhotos(folderId: string, photos: DrivePhoto[]): void {
  if (typeof window === 'undefined' || !folderId || photos.length === 0) return;
  try {
    const payload: CachedDriveEntry = { savedAt: Date.now(), photos };
    window.sessionStorage.setItem(`${CACHE_PREFIX}${folderId}`, JSON.stringify(payload));
  } catch {
    // Ignore quota errors on very large folders
  }
}

export async function fetchDrivePhotosCached(folderId: string): Promise<DrivePhoto[]> {
  if (!folderId) return [];
  const cached = readCachedDrivePhotos(folderId);
  if (cached && cached.length > 0) return cached;

  const existing = inflightRequests.get(folderId);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const res = await fetch(`/api/drive/${encodeURIComponent(folderId)}`);
      if (!res.ok) return [];
      const data = await res.json();
      const photos: DrivePhoto[] = Array.isArray(data?.photos) ? data.photos : [];
      if (photos.length > 0) writeCachedDrivePhotos(folderId, photos);
      return photos;
    } catch {
      return [];
    } finally {
      inflightRequests.delete(folderId);
    }
  })();

  inflightRequests.set(folderId, promise);
  return promise;
}
