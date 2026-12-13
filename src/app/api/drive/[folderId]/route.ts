import { NextRequest, NextResponse } from 'next/server';
import { DEMO_EDITORIAL_PHOTOS } from '@/lib/drive-utils';
import {
  crawlDriveApiV3,
  crawlPublicEmbeddedDrive,
  summarizePhotoFolders,
} from '@/utils/drive-folder-crawler';

const DRIVE_CDN_CACHE_HEADERS = {
  'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=1800',
};

export async function GET(
  request: NextRequest,
  { params }: { params: { folderId: string } }
) {
  const folderId = params.folderId;
  const apiKey = process.env.GOOGLE_DRIVE_API_KEY;
  const strictMode = request.nextUrl.searchParams.get('strict') === '1';

  const isDemoFolder =
    !folderId ||
    folderId.startsWith('demo-') ||
    folderId === '1x9BAidaFauziRAW74Editorial' ||
    folderId === '1y8CDimasSarahWedding74' ||
    folderId === '1z7DRezaKiranaPortrait35mm';

  if (isDemoFolder) {
    if (strictMode) {
      return NextResponse.json({
        source: 'empty-or-private',
        folderId,
        warning:
          'Silakan tempel link folder Google Drive foto Anda sendiri (pastikan akses folder disetel ke "Siapa saja yang memiliki link / Anyone with the link").',
        count: 0,
        folders: [],
        photos: [],
      });
    }
    return NextResponse.json({
      source: 'demo-fallback',
      folderId,
      count: DEMO_EDITORIAL_PHOTOS.length,
      folders: [],
      photos: DEMO_EDITORIAL_PHOTOS,
    });
  }

  const hasValidApiKey =
    Boolean(apiKey) &&
    apiKey !== 'your-google-drive-api-key' &&
    apiKey!.trim() !== '';

  if (hasValidApiKey) {
    const apiPhotos = await crawlDriveApiV3(folderId, apiKey!);
    if (apiPhotos && apiPhotos.length > 0) {
      return NextResponse.json(
        {
          source: 'google-drive-v3',
          folderId,
          count: apiPhotos.length,
          folders: summarizePhotoFolders(apiPhotos),
          photos: apiPhotos,
        },
        { headers: DRIVE_CDN_CACHE_HEADERS }
      );
    }
  }

  const publicPhotos = await crawlPublicEmbeddedDrive(folderId);
  if (publicPhotos && publicPhotos.length > 0) {
    return NextResponse.json(
      {
        source: 'google-drive-public',
        folderId,
        count: publicPhotos.length,
        folders: summarizePhotoFolders(publicPhotos),
        photos: publicPhotos,
      },
      { headers: DRIVE_CDN_CACHE_HEADERS }
    );
  }

  if (strictMode) {
    return NextResponse.json({
      source: 'empty-or-private',
      folderId,
      warning:
        'Folder Google Drive belum dibuka ke Publik ("Siapa saja yang memiliki link / Anyone with the link") atau tidak berisi file foto.',
      count: 0,
      folders: [],
      photos: [],
    });
  }

  return NextResponse.json({
    source: 'demo-fallback',
    folderId,
    warning:
      'Folder belum publik atau kosong. Menampilkan foto demo Portrait & Landscape.',
    count: DEMO_EDITORIAL_PHOTOS.length,
    folders: [],
    photos: DEMO_EDITORIAL_PHOTOS,
  });
}
