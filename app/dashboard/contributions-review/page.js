"use client";

import { useEffect, useState } from "react";
import { Eye, Check, X, ClipboardList } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/Toast";
import { TableShell, Thead, Th, Tr, Td } from "@/components/ui/Table";
import { Spinner, EmptyState } from "@/components/ui/Feedback";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { formatCredits, formatDate } from "@/lib/utils";

export default function ContributionsReviewPage() {
  const { user } = useAuth();
  const toast = useToast();
  const [rows, setRows] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [actingId, setActingId] = useState(null);

  const load = () => {
    if (!user?.email) return;
    api
      .get(`/contributions/creator/pending/${encodeURIComponent(user.email)}`)
      .then(setRows)
      .catch(() => setRows([]));
  };

  /* eslint-disable react-hooks/exhaustive-deps -- load closes over user.email, already listed */
  useEffect(() => {
    load();
  }, [user?.email]);
  /* eslint-enable react-hooks/exhaustive-deps */

  async function handleDecision(id, decision) {
    setActingId(id);
    try {
      await api.patch(`/contributions/${decision}/${id}`);
      toast.success(decision === "approve" ? "Contribution approved" : "Contribution rejected — credits refunded");
      setRows((r) => r.filter((c) => c._id !== id));
      setViewing(null);
    } catch (err) {
      toast.error(err.message || "Could not update contribution");
    } finally {
      setActingId(null);
    }
  }

  if (rows === null) return <Spinner />;

  if (rows.length === 0) {
    return <EmptyState icon={ClipboardList} title="Nothing to review" description="Pending pledges to your campaigns will show up here." />;
  }

  return (
    <>
      <TableShell>
        <Thead>
          <Th>Supporter</Th>
          <Th>Campaign</Th>
          <Th>Amount</Th>
          <Th>Date</Th>
          <Th></Th>
        </Thead>
        <tbody>
          {rows.map((c) => (
            <Tr key={c._id}>
              <Td className="font-medium text-ink">{c.supporter_name}</Td>
              <Td className="text-ink/60">{c.campaign_title}</Td>
              <Td className="stat-figure">{formatCredits(c.contribution_amount)}</Td>
              <Td className="text-ink/50 stat-figure">{formatDate(c.current_date)}</Td>
              <Td>
                <div className="flex items-center gap-1.5 justify-end">
                  <button
                    onClick={() => setViewing(c)}
                    className="p-2 rounded-control hover:bg-ink/6 text-ink/50"
                    aria-label="View"
                  >
                    <Eye className="size-4" />
                  </button>
                  <button
                    onClick={() => handleDecision(c._id, "approve")}
                    disabled={actingId === c._id}
                    className="p-2 rounded-control hover:bg-ledger-soft text-ledger disabled:opacity-40"
                    aria-label="Approve"
                  >
                    <Check className="size-4" />
                  </button>
                  <button
                    onClick={() => handleDecision(c._id, "reject")}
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

      <Modal open={!!viewing} onClose={() => setViewing(null)} title="Contribution detail">
        {viewing && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-ink/45 text-xs mb-1">Supporter</p>
                <p className="font-medium text-ink">{viewing.supporter_name}</p>
              </div>
              <div>
                <p className="text-ink/45 text-xs mb-1">Amount</p>
                <p className="font-medium stat-figure">{formatCredits(viewing.contribution_amount)}</p>
              </div>
              <div className="col-span-2">
                <p className="text-ink/45 text-xs mb-1">Campaign</p>
                <p className="font-medium text-ink">{viewing.campaign_title}</p>
              </div>
            </div>
            {viewing.message && (
              <div className="bg-paper-dim rounded-control p-4">
                <p className="text-ink/45 text-xs mb-1.5">Message</p>
                <p className="text-sm text-ink/75 leading-relaxed">{viewing.message}</p>
              </div>
            )}
            <div className="flex gap-2 pt-2">
              <Button
                variant="ledger"
                className="flex-1 justify-center"
                loading={actingId === viewing._id}
                onClick={() => handleDecision(viewing._id, "approve")}
              >
                Approve
              </Button>
              <Button
                variant="danger"
                className="flex-1 justify-center"
                loading={actingId === viewing._id}
                onClick={() => handleDecision(viewing._id, "reject")}
              >
                Reject
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
