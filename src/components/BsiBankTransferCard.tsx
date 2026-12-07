'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Building2,
  Check,
  Copy,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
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
    `.\n\nBerikut saya lampirkan *screenshot bukti transfer* untuk aktivasi akun studio saya. Terima kasih!`;

  const waUrl =
    customWaUrl ||
    `https://wa.me/${SUPER_ADMIN_WA_NUMBER}?text=${encodeURIComponent(defaultWaText)}`;

  return (
    <div
      className={`glass-panel border border-emerald-400/35 bg-emerald-400/[0.04] rounded-2xl flex flex-col gap-3.5 ${
        compact ? 'p-4' : 'p-5 md:p-6'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-emerald-300 font-jakarta font-bold text-[11px] uppercase tracking-[0.16em]">
          <Building2 className="w-4 h-4 shrink-0" />
          <span>Transfer Langsung • {BSI_BANK_NAME}</span>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-400/35 font-mono text-[10px] font-bold text-emerald-200">
          <ShieldCheck className="w-3 h-3" />
          REKENING RESMI
        </span>
      </div>

      <div
        className={`flex flex-col ${
          compact ? 'gap-3' : 'md:flex-row md:items-center md:justify-between gap-4'
        } bg-[#060D1A]/80 border border-white/10 rounded-xl p-4`}
      >
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
            NO. REKENING BSI
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono font-extrabold text-xl sm:text-2xl tracking-[0.12em] text-white">
              {BSI_ACCOUNT_NUMBER}
            </span>
            <button
              type="button"
              onClick={handleCopyRek}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-jakarta font-bold text-[11px] transition-all ${
                copiedRek
                  ? 'bg-emerald-400 text-slate-950'
                  : 'bg-white/10 hover:bg-emerald-400/20 text-emerald-200 border border-emerald-400/35'
              }`}
            >
              {copiedRek ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin No. Rek</span>
                </>
              )}
            </button>
          </div>
          <span className="font-jakarta text-xs text-slate-300 mt-0.5">
            Atas Nama:{' '}
            <strong className="text-white font-bold">{BSI_ACCOUNT_HOLDER}</strong>
          </span>
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-jakarta font-extrabold text-xs uppercase tracking-[0.12em] shadow-[0_0_24px_rgba(52,211,153,0.28)] transition-all shrink-0"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>Kirim Bukti Transfer ke WA</span>
        </a>
      </div>

      <p className="font-jakarta text-[11px] sm:text-xs text-slate-300 leading-relaxed">
        <strong className="text-emerald-300">Cara Bayar:</strong> Transfer sesuai
        nominal paket ke rekening{' '}
        <strong className="text-white">BSI {BSI_ACCOUNT_NUMBER}</strong> a.n.{' '}
        <strong className="text-white">{BSI_ACCOUNT_HOLDER}</strong>, lalu{' '}
        <strong className="text-emerald-200">
          wajib kirim screenshot bukti transfer ke WhatsApp Admin (089614114644)
        </strong>{' '}
        agar akun studio Anda langsung diaktifkan.
      </p>
    </div>
  );
}
