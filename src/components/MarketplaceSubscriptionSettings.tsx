import React from 'react';
import { CalendarClock, CreditCard } from 'lucide-react';

export const MarketplaceSubscriptionSettings: React.FC = () => (
  <section className="mt-5 rounded-2xl border border-spider-border bg-spider-bg/70 p-4" aria-labelledby="marketplace-subscription-heading">
    <div className="flex items-start gap-3">
      <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-spider-deep" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h3 id="marketplace-subscription-heading" className="text-sm font-extrabold text-spider-text">Marketplace subscription</h3>
          <span className="rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-amber-800">
            Coming soon
          </span>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-emerald-700">
          <CalendarClock className="h-3.5 w-3.5" />
          Free Pass: all marketplace services are currently free.
        </p>
      </div>
    </div>
  </section>
);
