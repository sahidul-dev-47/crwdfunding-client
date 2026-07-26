"use client";

import { useEffect, useState } from "react";
import { Landmark } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/Toast";
import StatCard from "@/components/dashboard/StatCard";
import Button from "@/components/ui/Button";
import { Field, Input, Select } from "@/components/ui/Field";
import { Spinner } from "@/components/ui/Feedback";
import { formatCredits, formatDollars } from "@/lib/utils";

const CREDITS_PER_DOLLAR = 20;

export default function WithdrawalsPage() {
  const { user } = useAuth();
  const toast = useToast();
  const [summary, setSummary] = useState(null);
  const [credits, setCredits] = useState("");
  const [paymentSystem, setPaymentSystem] = useState("Stripe");
  const [accountNumber, setAccountNumber] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const load = () => {
    if (!user?.email) return;
    api.get(`/withdrawals/creator/summary/${encodeURIComponent(user.email)}`).then(setSummary).catch(() => setSummary({}));
  };

  /* eslint-disable react-hooks/exhaustive-deps -- load closes over user.email, already listed */
  useEffect(() => {
    load();
  }, [user?.email]);
  /* eslint-enable react-hooks/exhaustive-deps */

  const creditsNum = Number(credits) || 0;
  const dollarAmount = creditsNum / CREDITS_PER_DOLLAR;
  const exceedsRaised = summary && creditsNum > summary.totalRaisedCredits;
  const canRequest = summary?.canWithdraw;

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/withdrawals", { withdrawal_credit: creditsNum, payment_system: paymentSystem, account_number: accountNumber });
      toast.success("Withdrawal request submitted — the admin team will process it shortly.");
      setCredits("");
      setAccountNumber("");
      load();
    } catch (err) {
      toast.error(err.message || "Could not submit withdrawal request");
    } finally {
      setSubmitting(false);
    }
  }

  if (!summary) return <Spinner />;

  return (
    <div className="space-y-8 max-w-2xl">
      <div className="grid sm:grid-cols-2 gap-4">
        <StatCard icon={Landmark} label="Total raised" value={formatCredits(summary.totalRaisedCredits)} tone="ink" />
        <StatCard icon={Landmark} label="Withdrawable" value={formatDollars(summary.withdrawableDollars)} tone="ledger" />
      </div>

      {!canRequest ? (
        <div className="bg-brass-soft border border-brass/25 rounded-card p-5 text-sm text-[#7a5f34]">
          You need at least {formatCredits(summary.minWithdrawableCredits)} raised across your campaigns before you
          can request a withdrawal. You currently have {formatCredits(summary.totalRaisedCredits)}.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white/60 border border-ink/10 rounded-card p-6 space-y-4">
          <Field label="Credits to withdraw" required error={exceedsRaised ? "Cannot exceed total raised credits" : undefined}>
            <Input
              type="number"
              min={1}
              max={summary.totalRaisedCredits}
              value={credits}
              onChange={(e) => setCredits(e.target.value)}
              required
            />
          </Field>

          <Field label="Withdrawal amount" hint="Calculated automatically — 20 credits = $1">
            <Input value={formatDollars(dollarAmount)} disabled className="bg-ink/5 text-ink/60" />
          </Field>

          <Field label="Payment system" required>
            <Select value={paymentSystem} onChange={(e) => setPaymentSystem(e.target.value)}>
              <option value="Stripe">Stripe</option>
              <option value="Bkash">Bkash</option>
              <option value="Rocket">Rocket</option>
              <option value="Nagad">Nagad</option>
            </Select>
          </Field>

          <Field label="Account number" required>
            <Input value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} placeholder="e.g. 01XXXXXXXXX" required />
          </Field>

          {creditsNum <= 0 || exceedsRaised ? (
            <p className="text-sm text-ink/45 text-center py-2.5">Insufficient credit</p>
          ) : (
            <Button type="submit" loading={submitting} className="w-full justify-center">
              Request withdrawal
            </Button>
          )}
        </form>
      )}
    </div>
  );
}
