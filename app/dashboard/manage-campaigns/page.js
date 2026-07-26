"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trash2, Boxes, ExternalLink } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/Toast";
import { TableShell, Thead, Th, Tr, Td } from "@/components/ui/Table";
import { Badge, statusTone } from "@/components/ui/Card";
import { Spinner, EmptyState } from "@/components/ui/Feedback";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { formatCredits } from "@/lib/utils";

export default function ManageCampaignsPage() {
  const toast = useToast();
  const [campaigns, setCampaigns] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = () => api.get("/campaigns").then(setCampaigns).catch(() => setCampaigns([]));
  useEffect(() => {
    load();
  }, []);

  async function handleDelete() {
    setBusy(true);
    try {
      await api.delete(`/campaigns/admin/${deleting._id}`);
      setCampaigns((c) => c.filter((x) => x._id !== deleting._id));
      toast.success("Campaign deleted");
      setDeleting(null);
    } catch (err) {
      toast.error(err.message || "Could not delete campaign");
    } finally {
      setBusy(false);
    }
  }

  if (campaigns === null) return <Spinner />;
  if (campaigns.length === 0) return <EmptyState icon={Boxes} title="No campaigns yet" />;

  return (
    <>
      <TableShell>
        <Thead>
          <Th>Campaign</Th>
          <Th>Creator</Th>
          <Th>Raised / Goal</Th>
          <Th>Status</Th>
          <Th></Th>
        </Thead>
        <tbody>
          {campaigns.map((c) => (
            <Tr key={c._id}>
              <Td className="font-medium text-ink max-w-[200px]">
                <Link href={`/campaigns/${c._id}`} target="_blank" className="hover:text-ember-dim flex items-center gap-1.5">
                  <span className="truncate">{c.campaign_title}</span>
                  <ExternalLink className="size-3 shrink-0 opacity-50" />
                </Link>
              </Td>
              <Td className="text-ink/60">{c.creator_name}</Td>
              <Td className="stat-figure">
                {formatCredits(c.amount_raised)} / {formatCredits(c.funding_goal)}
              </Td>
              <Td>
                <Badge tone={statusTone(c.status)}>{c.status}</Badge>
              </Td>
              <Td>
                <button onClick={() => setDeleting(c)} className="p-2 rounded-control hover:bg-danger-soft text-danger" aria-label="Delete">
                  <Trash2 className="size-4" />
                </button>
              </Td>
            </Tr>
          ))}
        </tbody>
      </TableShell>

      <Modal open={!!deleting} onClose={() => setDeleting(null)} title="Delete campaign?" maxWidth="max-w-sm">
        {deleting && (
          <div className="space-y-5">
            <p className="text-sm text-ink/65">
              Permanently delete <strong className="text-ink">{deleting.campaign_title}</strong>?
            </p>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 justify-center" onClick={() => setDeleting(null)}>
                Cancel
              </Button>
              <Button variant="danger" className="flex-1 justify-center" loading={busy} onClick={handleDelete}>
                Delete
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
