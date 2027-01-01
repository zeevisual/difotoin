'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Building2, Check, Copy, MessageCircle } from 'lucide-react';
import { SUPER_ADMIN_WA_NUMBER } from '@/lib/supabase';
import { formatRupiah } from '@/utils/pricing-plans';

export const BSI_BANK_NAME = 'BSI (Bank Syariah Indonesia)';
export const BSI_ACCOUNT_NUMBER = '7189272361';
export const BSI_ACCOUNT_HOLDER = 'Ziyad Fadhillah';

interface BsiBankTransferCardProps {
  compact?: boolean;
  planTitle?: string;
  amount?: number;
  customWaUrl?: string;
}

export default function BsiBankTransferCard({
  compact = false,
  planTitle,
  amount,
  customWaUrl,
}: BsiBankTransferCardProps) {
  const [copiedRek, setCopiedRek] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopyRek() {
    try {
      await navigator.clipboard.writeText(BSI_ACCOUNT_NUMBER);
      setCopiedRek(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopiedRek(false), 2200);
    } catch {
      setCopiedRek(false);
    }
  }

  const defaultWaText =
    `Halo Admin Bukafoto (Ziyad Fadhillah), saya sudah transfer via Bank BSI (${BSI_ACCOUNT_NUMBER})` +
    (planTitle ? ` untuk paket *${planTitle}*` : ' untuk langganan Studio Bukafoto') +
    (amount ? ` senilai *${formatRupiah(amount)}*` : '') +
    `.\n\nBerikut saya lampirkan *screenshot bukti transfer* untuk aktivasi akun studio saya. Terima kasih.`;

  const waUrl =
    customWaUrl ||
    `https://wa.me/${SUPER_ADMIN_WA_NUMBER}?text=${encodeURIComponent(defaultWaText)}`;

  return (
    <div
      className={`glass-panel rounded-xl border-white/10 flex flex-col gap-4 ${
        compact ? 'p-4' : 'p-6'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-slate-200 font-jakarta font-medium text-sm">
          <Building2 className="w-4 h-4 text-emerald-400 shrink-0" strokeWidth={1.5} />
          <span>Transfer langsung — {BSI_BANK_NAME}</span>
        </div>
        <span className="font-mono text-xs text-emerald-400">
          Rekening resmi
        </span>
      </div>

      <div
        className={`flex flex-col ${
          compact ? 'gap-3' : 'md:flex-row md:items-center md:justify-between gap-4'
        } bg-[#060A13]/80 border border-white/[0.08] rounded-lg p-4`}
      >
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs text-slate-400">
            No. rekening BSI
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono font-semibold text-xl sm:text-2xl tracking-[0.06em] text-white tabular-nums">
              {BSI_ACCOUNT_NUMBER}
            </span>
            <button
              type="button"
              onClick={handleCopyRek}
              className={`btn-futuristic inline-flex items-center gap-1.5 h-8 px-3 rounded-md font-jakarta font-medium text-xs ${
                copiedRek
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-white/[0.08] hover:bg-white/[0.14] text-slate-200 border border-white/10'
              }`}
            >
              {copiedRek ? (
                <>
                  <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Salin</span>
                </>
              )}
            </button>
          </div>
          <span className="font-jakarta text-xs text-slate-400 mt-0.5">
            Atas nama <span className="text-slate-200 font-medium">{BSI_ACCOUNT_HOLDER}</span>
          </span>
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-futuristic inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-jakarta font-medium text-sm shrink-0 whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
          <span>Kirim bukti transfer ke WA</span>
        </a>
      </div>

      <p className="font-jakarta text-xs text-slate-400 leading-relaxed">
        Transfer sesuai nominal paket ke BSI {BSI_ACCOUNT_NUMBER} a.n.{' '}
        {BSI_ACCOUNT_HOLDER}, lalu wajib kirim screenshot bukti transfer ke
        WhatsApp admin (089614114644) untuk aktivasi akun studio.
      </p>
    </div>
  );
}
