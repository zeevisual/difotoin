import type { DrivePhoto } from '@/types/difotoin';

const MAX_NESTED_DEPTH = 3;
const MAX_TOTAL_FOLDERS = 25;
const SUBFOLDER_BATCH_SIZE = 5;
const CATEGORIES: Array<'Outdoor' | 'Studio' | 'Detail & Cincin'> = [
  'Outdoor',
  'Studio',
  'Detail & Cincin',
];

interface GoogleDriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  webContentLink?: string;
  imageMediaMetadata?: {
    width?: number;
    height?: number;
    aperture?: number;
    isoSpeed?: number;
  };
}

interface SubfolderRef {
  id: string;
  path: string;
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .trim();
}

function isNonImageEntry(fileName: string, rawBlock?: string): boolean {
  if (
    /\.(mp4|mov|avi|mkv|wmv|flv|webm|m4v|pdf|zip|rar|7z|doc|docx|xls|xlsx|ppt|pptx|txt|csv|mp3|wav|aac|json|xml|psd|ai|xmp)$/i.test(
      fileName
    )
  ) {
    return true;
  }
  if (
    rawBlock &&
    /type\/(video|audio|application|text)\//i.test(rawBlock) &&
    !/type\/image\//i.test(rawBlock)
  ) {
    return true;
  }
  return false;
}

function toDrivePhoto(
  fileId: string,
  fileName: string,
  index: number,
  folderPath: string,
  meta?: {
    mimeType?: string;
    downloadUrl?: string;
    aspectRatio?: 'portrait' | 'landscape' | 'square';
    exif?: string;
  }
): DrivePhoto {
  return {
    id: fileId,
    name: fileName,
    mimeType: meta?.mimeType || 'image/jpeg',
    thumbnailUrl: `https://drive.google.com/thumbnail?id=${fileId}&sz=w800`,
    fullResUrl: `https://drive.google.com/thumbnail?id=${fileId}&sz=w2200`,
    downloadUrl:
      meta?.downloadUrl ||
      `https://drive.google.com/uc?export=download&id=${fileId}`,
    category: CATEGORIES[index % CATEGORIES.length],
    location: folderPath || 'Folder Utama',
    capturedAt: '16:30 WIB',
    caption: fileName,
    exif: meta?.exif || 'Bukafoto RAW Proof',
    aspectRatio: meta?.aspectRatio || (index % 3 === 1 ? 'landscape' : 'portrait'),
    folderPath: folderPath || 'Folder Utama',
  };
}

async function runBfsCrawl(
  rootFolderId: string,
  visited: Set<string>,
  fetchOne: (folderId: string, parentPath: string) => Promise<SubfolderRef[]>
): Promise<void> {
  let currentLevel: SubfolderRef[] = [{ id: rootFolderId, path: '' }];
  for (let depth = 0; depth <= MAX_NESTED_DEPTH && currentLevel.length > 0; depth++) {
    const nextLevel: SubfolderRef[] = [];
    for (let i = 0; i < currentLevel.length; i += SUBFOLDER_BATCH_SIZE) {
      const batch = currentLevel.slice(i, i + SUBFOLDER_BATCH_SIZE);
      const nestedArrays = await Promise.all(batch.map((f) => fetchOne(f.id, f.path)));
      nestedArrays.forEach((arr) => nextLevel.push(...arr));
      if (visited.size >= MAX_TOTAL_FOLDERS) break;
    }
    currentLevel = nextLevel;
  }
}

export async function crawlPublicEmbeddedDrive(
  rootFolderId: string
): Promise<DrivePhoto[] | null> {
  const visited = new Set<string>();
  const seenPhotoIds = new Set<string>();
  const allPhotos: DrivePhoto[] = [];

  async function fetchOneFolder(folderId: string, parentPath: string): Promise<SubfolderRef[]> {
    if (visited.has(folderId) || visited.size >= MAX_TOTAL_FOLDERS) return [];
    visited.add(folderId);

    try {
      const embedUrl = `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(
        folderId
      )}#list`;
      const res = await fetch(embedUrl, {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
        next: { revalidate: 60 },
      });
      if (!res.ok) return [];
      const html = await res.text();
      const blocks = html.split('id="entry-').slice(1);
      const subfolders: SubfolderRef[] = [];

      for (const block of blocks) {
        const entryId = block.split('"')[0]?.trim();
        const titleMatch = block.match(/<div class="flip-entry-title">([^<]+)<\/div>/);
        if (!entryId || !titleMatch?.[1]) continue;

        const title = decodeHtmlEntities(titleMatch[1]);
        const isFolder =
          block.includes('/drive/folders/') ||
          block.includes('aria-label="Folder"') ||
          block.includes('drive-sprite-folder');

        if (isFolder) {
          if (!visited.has(entryId)) {
            subfolders.push({
              id: entryId,
              path: parentPath ? `${parentPath} / ${title}` : title,
            });
          }
          continue;
        }

        if (isNonImageEntry(title, block) || seenPhotoIds.has(entryId)) continue;
        seenPhotoIds.add(entryId);
        allPhotos.push(
          toDrivePhoto(entryId, title, allPhotos.length, parentPath || 'Folder Utama')
        );
      }

      return subfolders;
    } catch {
      return [];
    }
  }

  await runBfsCrawl(rootFolderId, visited, fetchOneFolder);
  return allPhotos.length > 0 ? allPhotos : null;
}

export async function crawlDriveApiV3(
  rootFolderId: string,
  apiKey: string
): Promise<DrivePhoto[] | null> {
  const visited = new Set<string>();
  const seenPhotoIds = new Set<string>();
  const allPhotos: DrivePhoto[] = [];

  async function fetchOneApiFolder(folderId: string, parentPath: string): Promise<SubfolderRef[]> {
    if (visited.has(folderId) || visited.size >= MAX_TOTAL_FOLDERS) return [];
    visited.add(folderId);

    try {
      const query = encodeURIComponent(
        `'${folderId}' in parents and (mimeType contains 'image/' or mimeType = 'application/vnd.google-apps.folder') and trashed = false`
      );
      const fields = encodeURIComponent(
        'files(id,name,mimeType,webContentLink,imageMediaMetadata)'
      );
      const url = `https://www.googleapis.com/drive/v3/files?q=${query}&fields=${fields}&orderBy=name&pageSize=200&key=${apiKey}`;
      const res = await fetch(url, { next: { revalidate: 60 } });
      if (!res.ok) return [];

      const data = (await res.json()) as { files?: GoogleDriveFileItem[] };
      const files = data.files ?? [];
      const subfolders: SubfolderRef[] = [];

      for (const file of files) {
        if (file.mimeType === 'application/vnd.google-apps.folder') {
          if (!visited.has(file.id)) {
            subfolders.push({
              id: file.id,
              path: parentPath ? `${parentPath} / ${file.name}` : file.name,
            });
          }
          continue;
        }
        if (seenPhotoIds.has(file.id)) continue;
        seenPhotoIds.add(file.id);

        const w = file.imageMediaMetadata?.width ?? 4;
        const h = file.imageMediaMetadata?.height ?? 5;
        const aspectRatio: 'portrait' | 'landscape' | 'square' =
          w > h * 1.1 ? 'landscape' : Math.abs(w - h) <= w * 0.12 ? 'square' : 'portrait';
        const ap = file.imageMediaMetadata?.aperture ? `f/${file.imageMediaMetadata.aperture}` : 'f/2.0';
        const iso = file.imageMediaMetadata?.isoSpeed ? `ISO ${file.imageMediaMetadata.isoSpeed}` : 'ISO 160';

        allPhotos.push(
          toDrivePhoto(file.id, file.name, allPhotos.length, parentPath || 'Folder Utama', {
            mimeType: file.mimeType,
            downloadUrl: file.webContentLink,
            aspectRatio,
            exif: `${ap} • ${iso}`,
          })
        );
      }
      return subfolders;
    } catch {
      return [];
    }
  }

  await runBfsCrawl(rootFolderId, visited, fetchOneApiFolder);
  return allPhotos.length > 0 ? allPhotos : null;
}

export function summarizePhotoFolders(
  photos: DrivePhoto[]
): Array<{ name: string; count: number }> {
  const counts = new Map<string, number>();
  for (const p of photos) {
    const label = p.folderPath || 'Folder Utama';
    counts.set(label, (counts.get(label) || 0) + 1);
  }
  return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
}
