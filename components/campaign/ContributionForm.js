"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/components/ui/Toast";
import Button from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/Field";
import { formatCredits } from "@/lib/utils";

export default function ContributionForm({ campaign, onContributed }) {
  const { profile, refreshProfile } = useAuth();
  const toast = useToast();
  const [amount, setAmount] = useState(campaign.minimum_contribution || 1);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const credits = profile?.credits ?? 0;
  const insufficient = amount > credits;
  const belowMinimum = amount < campaign.minimum_contribution;

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (belowMinimum) {
      setError(`Minimum pledge is ${formatCredits(campaign.minimum_contribution)}`);
      return;
    }
    if (insufficient) {
      setError("You don't have enough credits for this pledge");
      return;
    }

    setSubmitting(true);
    try {
      await api.post("/contributions", {
        campaign_id: campaign._id,
        contribution_amount: Number(amount),
        message,
      });
      toast.success("Pledge sent — it's held until the creator approves it.");
      setMessage("");
      await refreshProfile();
      onContributed?.();
    } catch (err) {
      setError(err.message || "Could not submit your pledge");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field label="Pledge amount" required error={error}>
        <div className="relative">
          <Input
            type="number"
            min={campaign.minimum_contribution}
            max={credits}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="pr-14"
          />
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-ink/40 font-data">credits</span>
        </div>
        <p className="text-xs text-ink/45 mt-1.5">
          Minimum {formatCredits(campaign.minimum_contribution)} · You have {formatCredits(credits)}
        </p>
      </Field>

      <Field label="Message to the creator" hint="Optional">
        <Textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Excited to see this shipped!" />
      </Field>

      <Button type="submit" size="lg" loading={submitting} className="w-full justify-center">
        Pledge {formatCredits(amount)}
      </Button>
    </form>
  );
}
