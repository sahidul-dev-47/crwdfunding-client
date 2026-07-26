"use client";

import { useEffect, useState } from "react";
import { Landmark, CheckCircle2 } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/Toast";
import { TableShell, Thead, Th, Tr, Td } from "@/components/ui/Table";
import { Spinner, EmptyState } from "@/components/ui/Feedback";
import Button from "@/components/ui/Button";
import { formatCredits, formatDollars, formatDate } from "@/lib/utils";

export default function WithdrawalRequestsPage() {
  const toast = useToast();
  const [rows, setRows] = useState(null);
  const [actingId, setActingId] = useState(null);

  const load = () => api.get("/withdrawals/pending").then(setRows).catch(() => setRows([]));
  useEffect(() => {
    load();
  }, []);

  async function handleApprove(id) {
    setActingId(id);
    try {
      await api.patch(`/withdrawals/approve/${id}`);
      toast.success("Marked as paid");
      setRows((r) => r.filter((w) => w._id !== id));
    } catch (err) {
      toast.error(err.message || "Could not process withdrawal");
    } finally {
      setActingId(null);
    }
  }

  if (rows === null) return <Spinner />;
  if (rows.length === 0) {
    return <EmptyState icon={Landmark} title="No pending withdrawal requests" description="Creator payout requests will show up here." />;
  }

  return (
    <TableShell>
      <Thead>
        <Th>Creator</Th>
        <Th>Credits</Th>
        <Th>Amount</Th>
        <Th>Payment system</Th>
        <Th>Account</Th>
        <Th>Requested</Th>
        <Th></Th>
      </Thead>
      <tbody>
        {rows.map((w) => (
          <Tr key={w._id}>
            <Td className="font-medium text-ink">{w.creator_name}</Td>
            <Td className="stat-figure">{formatCredits(w.withdrawal_credit)}</Td>
            <Td className="stat-figure text-ledger-dim font-medium">{formatDollars(w.withdrawal_amount)}</Td>
            <Td className="text-ink/60">{w.payment_system}</Td>
            <Td className="text-ink/50 font-data text-xs">{w.account_number}</Td>
            <Td className="text-ink/50 stat-figure">{formatDate(w.withdraw_date)}</Td>
            <Td>
              <Button
                size="sm"
                variant="ledger"
                loading={actingId === w._id}
                onClick={() => handleApprove(w._id)}
                className="gap-1.5"
              >
                <CheckCircle2 className="size-3.5" />
                Payment success
              </Button>
            </Td>
          </Tr>
        ))}
      </tbody>
    </TableShell>
  );
}
