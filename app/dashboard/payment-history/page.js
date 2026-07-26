"use client";

import { useEffect, useState } from "react";
import { Wallet } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { TableShell, Thead, Th, Tr, Td } from "@/components/ui/Table";
import { Badge, statusTone } from "@/components/ui/Card";
import { Spinner, EmptyState } from "@/components/ui/Feedback";
import { formatCredits, formatDollars, formatDate } from "@/lib/utils";

export default function PaymentHistoryPage() {
  const { user, role } = useAuth();
  const [rows, setRows] = useState(null);

  useEffect(() => {
    if (!user?.email || !role) return;
    const path =
      role === "Creator"
        ? `/withdrawals/creator/${encodeURIComponent(user.email)}`
        : `/payments/supporter/${encodeURIComponent(user.email)}`;
    api.get(path).then(setRows).catch(() => setRows([]));
  }, [user?.email, role]);

  if (rows === null) return <Spinner />;

  if (rows.length === 0) {
    return (
      <EmptyState
        icon={Wallet}
        title="No payments yet"
        description={role === "Creator" ? "Withdrawal payouts will appear here once processed." : "Credit purchases will appear here."}
      />
    );
  }

  if (role === "Creator") {
    return (
      <TableShell>
        <Thead>
          <Th>Date</Th>
          <Th>Credits withdrawn</Th>
          <Th>Amount</Th>
          <Th>Payment system</Th>
          <Th>Status</Th>
        </Thead>
        <tbody>
          {rows.map((w) => (
            <Tr key={w._id}>
              <Td className="stat-figure text-ink/60">{formatDate(w.withdraw_date)}</Td>
              <Td className="stat-figure">{formatCredits(w.withdrawal_credit)}</Td>
              <Td className="stat-figure text-ledger-dim font-medium">{formatDollars(w.withdrawal_amount)}</Td>
              <Td className="text-ink/60">{w.payment_system}</Td>
              <Td>
                <Badge tone={statusTone(w.status)}>{w.status}</Badge>
              </Td>
            </Tr>
          ))}
        </tbody>
      </TableShell>
    );
  }

  return (
    <TableShell>
      <Thead>
        <Th>Date</Th>
        <Th>Credits purchased</Th>
        <Th>Amount paid</Th>
        <Th>Transaction ID</Th>
      </Thead>
      <tbody>
        {rows.map((p) => (
          <Tr key={p._id}>
            <Td className="stat-figure text-ink/60">{formatDate(p.date)}</Td>
            <Td className="stat-figure">{formatCredits(p.credits)}</Td>
            <Td className="stat-figure text-ledger-dim font-medium">{formatDollars(p.amount)}</Td>
            <Td className="text-ink/40 text-xs font-data truncate max-w-[160px]">{p.transactionId}</Td>
          </Tr>
        ))}
      </tbody>
    </TableShell>
  );
}
