export type GuideTrackId = 'proofing' | 'album';

export interface GuideStepItem {
  id: string;
  track: GuideTrackId;
  stepNumber: number;
  badge: string;
  title: string;
  description: string;
  tip: string;
  sceneKey:
    | 'proofing-open'
    | 'proofing-select'
    | 'proofing-note'
    | 'proofing-submit'
    | 'album-owner'
    | 'album-curate'
    | 'album-cover-pin'
    | 'album-share';
}

export interface GuideTrackMeta {
  id: GuideTrackId;
  label: string;
  shortLabel: string;
  subtitle: string;
  accentLabel: string;
}

export const GUIDE_TRACKS: GuideTrackMeta[] = [
  {
    id: 'proofing',
    label: 'Cara Pilih Foto',
    shortLabel: 'Pilih Foto',
    subtitle: 'Seleksi foto favorit dari Google Drive & kirim otomatis ke WA',
    accentLabel: 'TAHAP 01 • PROOFING',
  },
  {
    id: 'album',
    label: 'Cara Atur Album 3D',
    shortLabel: 'Atur Album',
    subtitle: 'Kurasi album tamu, atur sampul, kunci PIN 4-digit & bagikan',
    accentLabel: 'TAHAP 02 • DIGITAL ALBUM',
  },
];

export const CLIENT_GUIDE_STEPS: Record<GuideTrackId, GuideStepItem[]> = {
  proofing: [
    {
      id: 'p-1',
      track: 'proofing',
      stepNumber: 1,
      badge: 'LANGKAH 01',
      title: 'Buka Link Galeri & Cek Subfolder',
      description:
        'Buka link dari fotografer langsung di browser HP atau laptop tanpa login. Jika foto dibagi ke beberapa folder (mis. Acara Utama & Sesi 2), tap tab folder di atas galeri.',
      tip: 'Gunakan tab Semua / Dipilih / Belum Dipilih agar tidak bingung saat menyortir ratusan foto.',
      sceneKey: 'proofing-open',
    },
    {
      id: 'p-2',
      track: 'proofing',
      stepNumber: 2,
      badge: 'LANGKAH 02',
      title: 'Tap Ikon Hati untuk Memilih Foto',
      description:
        'Klik tombol hati pada foto favorit yang ingin diedit. Nomor urut (#1, #2, #3) dan kuota di pojok atas otomatis bertambah dan tersimpan aman di cloud.',
      tip: 'Tap ikon kaca pembesar untuk melihat detail ekspresi atau fokus foto dalam layar penuh.',
      sceneKey: 'proofing-select',
    },
    {
      id: 'p-3',
      track: 'proofing',
      stepNumber: 3,
      badge: 'LANGKAH 03',
      title: 'Tambahkan Catatan Revisi per Foto',
      description:
        'Butuh permintaan khusus pada foto tertentu? Tap tombol "+ Catatan" di bawah foto lalu tulis arahan edit seperti retouch kulit, crop, atau warna.',
      tip: 'Catatan per foto akan ikut terlampir otomatis bersama nama file saat dikirim ke fotografer.',
      sceneKey: 'proofing-note',
    },
    {
      id: 'p-4',
      track: 'proofing',
      stepNumber: 4,
      badge: 'LANGKAH 04',
      title: 'Klik Kirim Pilihan ke WhatsApp',
      description:
        'Setelah kuota foto pas, klik "Kirim Pilihan" di pojok kanan atas. Semua nama file otomatis tersusun rapi berurutan dan langsung siap dikirim ke WA fotografer.',
      tip: 'Fotografer tinggal salin satu kali ke Lightroom — tanpa salah ketik kode foto.',
      sceneKey: 'proofing-submit',
    },
  ],
  album: [
    {
      id: 'a-1',
      track: 'album',
      stepNumber: 1,
      badge: 'LANGKAH 01',
      title: 'Masuk Mode Pemilik Album',
      description:
        'Buka Link Pemilik dari fotografer (berakhiran ?t=...) atau klik tombol "Atur Album Tamu" dari halaman Pilih Foto. Badge Mode Pemilik & panel kontrol akan muncul.',
      tip: 'Simpan Link Pemilik untuk Anda sendiri; gunakan Link Tamu saat membagikan ke keluarga.',
      sceneKey: 'album-owner',
    },
    {
      id: 'a-2',
      track: 'album',
      stepNumber: 2,
      badge: 'LANGKAH 02',
      title: 'Kurasi Foto yang Tampil ke Tamu',
      description:
        'Pilih mana saja foto yang boleh dilihat tamu pada galeri dan carousel 3D. Anda bisa centang manual satu per satu atau klik "Pakai Pilihan Edit" secara instan.',
      tip: 'Foto yang tidak dicentang tetap aman tersimpan, hanya disembunyikan dari tampilan tamu.',
      sceneKey: 'album-curate',
    },
    {
      id: 'a-3',
      track: 'album',
      stepNumber: 3,
      badge: 'LANGKAH 03',
      title: 'Atur Sampul & Pasang PIN 4-Digit',
      description:
        'Ganti foto sampul utama, geser posisi framing agar wajah pas di tengah layar, lalu aktifkan PIN 4-digit opsional jika album bersifat privat untuk keluarga dekat.',
      tip: 'Cek tampilan akhir lewat tombol "Pratinjau Tamu" sebelum menyebarkan link.',
      sceneKey: 'album-cover-pin',
    },
    {
      id: 'a-4',
      track: 'album',
      stepNumber: 4,
      badge: 'LANGKAH 04',
      title: 'Salin Link Tamu & Bagikan',
      description:
        'Klik "Salin Link Tamu" untuk mendapatkan URL bersih tanpa token pemilik. Kirim ke grup WhatsApp keluarga atau story agar tamu bisa menikmati Review 3D & unduh foto HD.',
      tip: 'Tamu dapat menikmati slideshow 3D dan mengunduh foto tanpa bisa mengubah pengaturan album.',
      sceneKey: 'album-share',
    },
  ],
};
