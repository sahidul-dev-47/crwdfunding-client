"use client";

import { useState } from "react";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/components/ui/Toast";
import Button from "@/components/ui/Button";
import { formatDollars } from "@/lib/utils";

const cardStyle = {
  style: {
    base: {
      fontSize: "14px",
      fontFamily: "IBM Plex Sans, sans-serif",
      color: "#17191b",
      "::placeholder": { color: "rgba(23,25,27,0.35)" },
    },
    invalid: { color: "#b23a2e" },
  },
};

export default function CheckoutForm({ pkg, onSuccess }) {
  const stripe = useStripe();
  const elements = useElements();
  const { refreshProfile } = useAuth();
  const toast = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!stripe || !elements) return;
    setSubmitting(true);
    setError("");

    try {
      const { clientSecret } = await api.post("/payments/create-payment-intent", { credits: pkg.credits });

      const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: { card: elements.getElement(CardElement) },
      });

      if (stripeError) {
        setError(stripeError.message);
        setSubmitting(false);
        return;
      }

      if (paymentIntent.status === "succeeded") {
        await api.post("/payments", {
          transactionId: paymentIntent.id,
          credits: pkg.credits,
          amount: pkg.price,
        });
        await refreshProfile();
        toast.success(`${pkg.credits} credits added to your account.`);
        onSuccess?.();
      }
    } catch (err) {
      setError(err.message || "Payment failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="border border-ink/15 rounded-control px-3.5 py-3">
        <CardElement options={cardStyle} />
      </div>
      {error && <p className="text-sm text-danger">{error}</p>}
      <p className="text-xs text-ink/45">
        Test card: 4242 4242 4242 4242, any future date, any CVC.
      </p>
      <Button type="submit" size="lg" loading={submitting} disabled={!stripe} className="w-full justify-center">
        Pay {formatDollars(pkg.price)} for {pkg.credits} credits
      </Button>
    </form>
  );
}
