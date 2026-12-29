export interface CompressedImageResult {
  dataUrl: string;
  aspectRatio: 'portrait' | 'landscape' | 'square';
  sizeKb: number;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Format gambar tidak didukung.'));
    img.src = src;
  });
}

function detectAspect(w: number, h: number): 'portrait' | 'landscape' | 'square' {
  if (w > h * 1.12) return 'landscape';
  if (h > w * 1.12) return 'portrait';
  return 'square';
}

/**
 * Compresses an uploaded image client-side via HTML5 Canvas into a compact
 * WebP (with JPEG fallback) data URL so portfolio uploads stay crisp and fast.
 */
export async function compressPortfolioImage(
  file: File,
  options?: { maxDim?: number; quality?: number; targetMaxKb?: number }
): Promise<CompressedImageResult> {
  const maxDim = options?.maxDim ?? 840;
  const targetMaxKb = options?.targetMaxKb ?? 85;
  let quality = options?.quality ?? 0.74;

  const rawSrc = await readFileAsDataUrl(file);
  const img = await loadImage(rawSrc);

  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
  const targetW = Math.max(1, Math.round((img.naturalWidth || 1) * scale));
  const targetH = Math.max(1, Math.round((img.naturalHeight || 1) * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Browser tidak mendukung kompresi canvas.');
  }
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, targetW, targetH);

  let dataUrl = canvas.toDataURL('image/webp', quality);
  if (!dataUrl.startsWith('data:image/webp')) {
    dataUrl = canvas.toDataURL('image/jpeg', quality);
  }

  let sizeKb = Math.round((dataUrl.length * 0.75) / 1024);
  const mime = dataUrl.startsWith('data:image/webp') ? 'image/webp' : 'image/jpeg';

  // Step down quality if photo is very noisy/detailed so cloud payload remains fast
  while (sizeKb > targetMaxKb && quality > 0.42) {
    quality = Number((quality - 0.1).toFixed(2));
    dataUrl = canvas.toDataURL(mime, quality);
    sizeKb = Math.round((dataUrl.length * 0.75) / 1024);
  }

  return {
    dataUrl,
    aspectRatio: detectAspect(targetW, targetH),
    sizeKb,
  };
}
