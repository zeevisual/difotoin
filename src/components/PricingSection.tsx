'use client';

import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { formatRupiah, SUBSCRIPTION_PLANS } from '@/utils/pricing-plans';
import QrisCheckoutModal from '@/components/QrisCheckoutModal';
import BsiBankTransferCard from '@/components/BsiBankTransferCard';
import { StudioSubscription } from '@/types/difotoin';

interface PricingSectionProps {
  compact?: boolean;
  onSuccessLogin?: (studio: StudioSubscription) => void;
}

export default function PricingSection({
  compact = false,
  onSuccessLogin,
}: PricingSectionProps) {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState(SUBSCRIPTION_PLANS[1].id);

  function openCheckout(planId: string) {
    setSelectedPlanId(planId);
    setCheckoutOpen(true);
  }

  return (
    <section id="pricing" className="w-full flex flex-col gap-8 py-8">
      <div className="flex flex-col items-center text-center gap-2">
        <span className="font-mono text-xs text-cyan-300">
          Aktivasi via Transfer BSI &amp; QRIS
        </span>
        <h2
          className={`font-jakarta font-semibold text-white tracking-[-0.02em] ${
            compact ? 'text-xl md:text-2xl' : 'text-2xl md:text-4xl'
          }`}
        >
          Harga langganan studio
        </h2>
        <p className="font-jakarta text-sm text-slate-300 max-w-xl leading-relaxed">
          Pilih paket sesuai kebutuhan studio, bayar lewat Transfer Bank BSI
          atau QRIS, lalu kirim bukti transfer ke WhatsApp admin untuk aktivasi.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SUBSCRIPTION_PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`glass-panel rounded-xl p-6 flex flex-col justify-between gap-6 ${
              plan.isPopular ? 'border-cyan-400/50 bg-cyan-400/[0.03]' : ''
            }`}
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-xs ${
                    plan.isPopular ? 'text-cyan-300 font-medium' : 'text-slate-400'
                  }`}
                >
                  {plan.badge}
                </span>
              </div>

              <div>
                <h3 className="font-jakarta font-medium text-base text-white">
                  {plan.title}
                </h3>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-jakarta font-semibold text-3xl text-white tabular-nums tracking-[-0.02em]">
                    {formatRupiah(plan.price)}
                  </span>
                  <span className="font-jakarta text-xs text-slate-400">
                    {plan.periodLabel}
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-500 line-through tabular-nums">
                  {formatRupiah(plan.originalPrice)}
                </span>
              </div>

              <div className="h-px bg-white/[0.08]" />

              <ul className="flex flex-col gap-2">
                {plan.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 font-jakarta text-xs text-slate-300 leading-snug"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => openCheckout(plan.id)}
              data-cursor="PILIH"
              className={`btn-futuristic w-full h-11 px-4 rounded-lg font-jakarta font-medium text-sm inline-flex items-center justify-center ${
                plan.isPopular
                  ? 'bg-cyan-400 hover:bg-cyan-300 text-slate-950'
                  : 'bg-white/[0.08] hover:bg-white/[0.14] text-white border border-white/10'
              }`}
            >
              Pilih paket
            </button>
          </div>
        ))}
      </div>

      <BsiBankTransferCard />

      <QrisCheckoutModal
        isOpen={checkoutOpen}
        initialPlanId={selectedPlanId}
        onClose={() => setCheckoutOpen(false)}
        onSuccessLogin={onSuccessLogin}
      />
    </section>
  );
}
