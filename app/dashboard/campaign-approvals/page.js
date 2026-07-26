"use client";

import { useEffect, useState } from "react";
import { Check, X, ShieldCheck } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/Toast";
import { TableShell, Thead, Th, Tr, Td } from "@/components/ui/Table";
import { Spinner, EmptyState } from "@/components/ui/Feedback";
import { formatCredits, formatDate } from "@/lib/utils";

export default function CampaignApprovalsPage() {
  const toast = useToast();
  const [rows, setRows] = useState(null);
  const [actingId, setActingId] = useState(null);

  const load = () => api.get("/campaigns/pending").then(setRows).catch(() => setRows([]));
  useEffect(() => {
    load();
  }, []);

  async function handleDecision(id, status) {
    setActingId(id);
    try {
      await api.patch(`/campaigns/status/${id}`, { status });
      toast.success(`Campaign ${status}`);
      setRows((r) => r.filter((c) => c._id !== id));
    } catch (err) {
      toast.error(err.message || "Could not update campaign");
    } finally {
      setActingId(null);
    }
  }

  if (rows === null) return <Spinner />;
  if (rows.length === 0) {
    return <EmptyState icon={ShieldCheck} title="No campaigns awaiting approval" description="New submissions will show up here." />;
  }

  return (
    <TableShell>
      <Thead>
        <Th>Campaign</Th>
        <Th>Creator</Th>
        <Th>Category</Th>
        <Th>Goal</Th>
        <Th>Deadline</Th>
        <Th></Th>
      </Thead>
      <tbody>
        {rows.map((c) => (
          <Tr key={c._id}>
            <Td className="font-medium text-ink max-w-[220px] truncate">{c.campaign_title}</Td>
            <Td className="text-ink/60">{c.creator_name}</Td>
            <Td className="text-ink/60">{c.category}</Td>
            <Td className="stat-figure">{formatCredits(c.funding_goal)}</Td>
            <Td className="text-ink/50 stat-figure">{formatDate(c.deadline)}</Td>
            <Td>
              <div className="flex items-center gap-1.5 justify-end">
                <button
                  onClick={() => handleDecision(c._id, "approved")}
                  disabled={actingId === c._id}
                  className="p-2 rounded-control hover:bg-ledger-soft text-ledger disabled:opacity-40"
                  aria-label="Approve"
                >
                  <Check className="size-4" />
                </button>
                <button
                  onClick={() => handleDecision(c._id, "rejected")}
                  disabled={actingId === c._id}
                  className="p-2 rounded-control hover:bg-danger-soft text-danger disabled:opacity-40"
                  aria-label="Reject"
                >
                  <X className="size-4" />
                </button>
              </div>
            </Td>
          </Tr>
        ))}
      </tbody>
    </TableShell>
  );
}
