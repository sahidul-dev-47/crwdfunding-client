"use client";

import { useState } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { Coins } from "lucide-react";
import { getStripe } from "@/lib/stripe";
import Modal from "@/components/ui/Modal";
import CheckoutForm from "@/components/dashboard/CheckoutForm";
import { formatDollars } from "@/lib/utils";

const PACKAGES = [
  { credits: 100, price: 10 },
  { credits: 300, price: 25 },
  { credits: 800, price: 60 },
  { credits: 1500, price: 110 },
];

export default function PurchaseCreditPage() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="space-y-6">
      <p className="text-sm text-ink/60 max-w-lg">
        Buy credits to pledge toward campaigns. Payments are processed securely by Stripe.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PACKAGES.map((pkg) => (
          <button
            key={pkg.credits}
            onClick={() => setSelected(pkg)}
            className="text-left bg-white/60 border border-ink/10 rounded-card p-6 hover:border-ember/40 hover:-translate-y-0.5 transition-all"
          >
            <Coins className="size-5 text-brass mb-4" />
            <p className="font-display font-bold text-2xl stat-figure text-ink">{pkg.credits.toLocaleString()}</p>
            <p className="text-xs text-ink/45 mb-4">credits</p>
            <p className="text-ember-dim font-semibold stat-figure">{formatDollars(pkg.price)}</p>
          </button>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected ? `Buy ${selected.credits} credits` : ""}>
        {selected && (
          <Elements stripe={getStripe()}>
            <CheckoutForm pkg={selected} onSuccess={() => setSelected(null)} />
          </Elements>
        )}
      </Modal>
    </div>
  );
}
