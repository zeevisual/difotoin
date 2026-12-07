import type { SelectionRecord } from '@/types/difotoin';

const VALID_IMAGE_EXT_REGEX =
  /\.(jpe?g|png|webp|heic|heif|gif|bmp|tiff?|avif|cr2|cr3|nef|arw|dng|raf|orf|rw2)$/i;

/**
 * Returns true only for real image filenames (rejecting Google Drive folder names
 * such as "RANZANI 2" that have no image extension or non-image documents).
 */
export function isValidPhotoFilename(filename: string | null | undefined): boolean {
  if (!filename) return false;
  return VALID_IMAGE_EXT_REGEX.test(filename.trim());
}

/**
 * Filters out folder names and orphan photo_ids that do not exist in the loaded gallery,
 * and re-numbers selected_order sequentially (1..N).
 */
export function sanitizeSelections(
  records: SelectionRecord[],
  validPhotoIds?: Set<string>
): { valid: SelectionRecord[]; removed: SelectionRecord[] } {
  const valid: SelectionRecord[] = [];
  const removed: SelectionRecord[] = [];
  const seenPhotoIds = new Set<string>();

  for (const record of records) {
    const hasValidName = isValidPhotoFilename(record.filename);
    const matchesLoadedPhoto =
      !validPhotoIds || validPhotoIds.size === 0 || validPhotoIds.has(record.photo_id);

    if (!hasValidName || !matchesLoadedPhoto || seenPhotoIds.has(record.photo_id)) {
      removed.push(record);
      continue;
    }

    seenPhotoIds.add(record.photo_id);
    valid.push({ ...record, selected_order: valid.length + 1 });
  }

  return { valid, removed };
}
