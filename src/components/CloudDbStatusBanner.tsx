'use client';

import React from 'react';
import { AlertTriangle, CheckCircle2, CloudOff, RefreshCw } from 'lucide-react';

interface CloudDbStatusBannerProps {
  cloudOnline: boolean | null;
  cloudError: string | null;
  syncNotice: string | null;
  isSyncing: boolean;
  onSyncNow: () => void;
}

export default function CloudDbStatusBanner({
  cloudOnline,
  cloudError,
  syncNotice,
  isSyncing,
  onSyncNow,
}: CloudDbStatusBannerProps) {
  if (cloudOnline === null) return null;

  return (
    <div
      className={`rounded-2xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
        cloudOnline
          ? 'bg-emerald-500/10 border-emerald-400/30 text-emerald-200'
          : 'bg-rose-500/15 border-rose-400/45 text-rose-100'
      }`}
    >
      <div className="flex items-start gap-2.5 text-xs font-jakarta leading-relaxed">
        {cloudOnline ? (
          <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
        ) : (
          <CloudOff className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        )}
        <div className="flex flex-col gap-0.5">
          <span className="font-bold flex items-center gap-1.5">
            {cloudOnline
              ? 'Database Cloud Supabase Terhubung — Link Klien Sinkron Lintas Perangkat'
              : 'PERINGATAN: Database Cloud Supabase Terputus (Mode Darurat ?s= Aktif)'}
          </span>
          {!cloudOnline && (
            <span className="text-[11px] text-rose-200/90">
              Link WhatsApp otomatis menyisipkan kode darurat (?s=) agar folder Google Drive tetap terbaca di HP klien meski DB mati ({cloudError || 'domain tidak ditemukan'}).
            </span>
          )}
          {syncNotice && (
            <span className="text-[11px] font-semibold text-cyan-200 flex items-center gap-1 mt-0.5">
              <AlertTriangle className="w-3 h-3 shrink-0" />
              {syncNotice}
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onSyncNow}
        disabled={isSyncing}
        className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 font-jakarta font-bold text-[11px] text-white transition-colors disabled:opacity-60"
      >
        <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
        <span>{isSyncing ? 'Menyinkronkan...' : 'Cek & Sync ke Cloud'}</span>
      </button>
    </div>
  );
}
