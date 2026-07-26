"use client";

import { useEffect, useState } from "react";
import { Receipt, Clock, Coins } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import StatCard from "@/components/dashboard/StatCard";
import { TableShell, Thead, Th, Tr, Td } from "@/components/ui/Table";
import { Badge, statusTone } from "@/components/ui/Card";
import { Spinner, EmptyState } from "@/components/ui/Feedback";
import { formatCredits } from "@/lib/utils";

export default function SupporterHomePage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [approved, setApproved] = useState(null);

  useEffect(() => {
    if (!user?.email) return;
    api.get(`/stats/supporter/${encodeURIComponent(user.email)}`).then(setStats).catch(() => setStats({}));
    api
      .get(`/contributions/supporter/approved/${encodeURIComponent(user.email)}`)
      .then(setApproved)
      .catch(() => setApproved([]));
  }, [user?.email]);

  return (
    <div className="space-y-8">
      <div className="grid sm:grid-cols-3 gap-4">
        <StatCard icon={Receipt} label="Total contributions" value={stats?.totalContributions ?? "—"} tone="ink" />
        <StatCard icon={Clock} label="Pending" value={stats?.pendingContributions ?? "—"} tone="brass" />
        <StatCard
          icon={Coins}
          label="Total contributed"
          value={stats ? formatCredits(stats.totalAmountContributed) : "—"}
          tone="ledger"
        />
      </div>

      <div>
        <h2 className="font-display font-semibold text-lg mb-4">Approved contributions</h2>
        {approved === null ? (
          <Spinner />
        ) : approved.length === 0 ? (
          <EmptyState icon={Receipt} title="No approved contributions yet" description="Once a creator approves your pledge, it'll show up here." />
        ) : (
          <TableShell>
            <Thead>
              <Th>Campaign</Th>
              <Th>Creator</Th>
              <Th>Amount</Th>
              <Th>Status</Th>
            </Thead>
            <tbody>
              {approved.map((c) => (
                <Tr key={c._id}>
                  <Td className="font-medium text-ink">{c.campaign_title}</Td>
                  <Td className="text-ink/60">{c.creator_name}</Td>
                  <Td className="stat-figure">{formatCredits(c.contribution_amount)}</Td>
                  <Td>
                    <Badge tone={statusTone(c.status)}>{c.status}</Badge>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </TableShell>
        )}
      </div>
    </div>
  );
}
