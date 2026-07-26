"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Pencil, Trash2, FolderKanban, ExternalLink } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/Toast";
import { TableShell, Thead, Th, Tr, Td } from "@/components/ui/Table";
import { Badge, statusTone } from "@/components/ui/Card";
import { Spinner, EmptyState } from "@/components/ui/Feedback";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/Field";
import Gauge from "@/components/ui/Gauge";
import { formatDate } from "@/lib/utils";

export default function MyCampaignsPage() {
  const { user } = useAuth();
  const toast = useToast();
  const [campaigns, setCampaigns] = useState(null);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = () => {
    if (!user?.email) return;
    api.get(`/campaigns/creator/${encodeURIComponent(user.email)}`).then(setCampaigns).catch(() => setCampaigns([]));
  };

  /* eslint-disable react-hooks/exhaustive-deps -- load closes over user.email, already listed */
  useEffect(() => {
    load();
  }, [user?.email]);
  /* eslint-enable react-hooks/exhaustive-deps */

  async function handleUpdate(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await api.patch(`/campaigns/${editing._id}`, {
        campaign_title: editing.campaign_title,
        campaign_story: editing.campaign_story,
        reward_info: editing.reward_info,
      });
      toast.success("Campaign updated");
      setEditing(null);
      load();
    } catch (err) {
      toast.error(err.message || "Could not update campaign");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    setBusy(true);
    try {
      await api.delete(`/campaigns/${deleting._id}`);
      toast.success("Campaign deleted — approved supporters were refunded");
      setDeleting(null);
      load();
    } catch (err) {
      toast.error(err.message || "Could not delete campaign");
    } finally {
      setBusy(false);
    }
  }

  if (campaigns === null) return <Spinner />;

  if (campaigns.length === 0) {
    return (
      <EmptyState
        icon={FolderKanban}
        title="No campaigns yet"
        description="Add your first campaign to start raising credits."
        action={
          <Button as={Link} href="/dashboard/add-campaign">
            Add New Campaign
          </Button>
        }
      />
    );
  }

  return (
    <>
      <TableShell>
        <Thead>
          <Th>Campaign</Th>
          <Th>Progress</Th>
          <Th>Deadline</Th>
          <Th>Status</Th>
          <Th></Th>
        </Thead>
        <tbody>
          {campaigns.map((c) => (
            <Tr key={c._id}>
              <Td className="font-medium text-ink max-w-[220px]">
                <Link href={`/campaigns/${c._id}`} target="_blank" className="hover:text-ember-dim flex items-center gap-1.5">
                  <span className="truncate">{c.campaign_title}</span>
                  <ExternalLink className="size-3 shrink-0 opacity-50" />
                </Link>
              </Td>
              <Td className="w-48">
                <Gauge raised={c.amount_raised} goal={c.funding_goal} size="sm" showLabel={false} />
              </Td>
              <Td className="text-ink/50 stat-figure">{formatDate(c.deadline)}</Td>
              <Td>
                <Badge tone={statusTone(c.status)}>{c.status}</Badge>
              </Td>
              <Td>
                <div className="flex items-center gap-1.5 justify-end">
                  <button onClick={() => setEditing({ ...c })} className="p-2 rounded-control hover:bg-ink/6 text-ink/50" aria-label="Update">
                    <Pencil className="size-4" />
                  </button>
                  <button onClick={() => setDeleting(c)} className="p-2 rounded-control hover:bg-danger-soft text-danger" aria-label="Delete">
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </Td>
            </Tr>
          ))}
        </tbody>
      </TableShell>

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Update campaign">
        {editing && (
          <form onSubmit={handleUpdate} className="space-y-4">
            <Field label="Campaign title" required>
              <Input value={editing.campaign_title} onChange={(e) => setEditing({ ...editing, campaign_title: e.target.value })} />
            </Field>
            <Field label="Campaign story" required>
              <Textarea rows={6} value={editing.campaign_story} onChange={(e) => setEditing({ ...editing, campaign_story: e.target.value })} />
            </Field>
            <Field label="Reward info">
              <Textarea rows={3} value={editing.reward_info} onChange={(e) => setEditing({ ...editing, reward_info: e.target.value })} />
            </Field>
            <Button type="submit" loading={busy} className="w-full justify-center">
              Save changes
            </Button>
          </form>
        )}
      </Modal>

      <Modal open={!!deleting} onClose={() => setDeleting(null)} title="Delete campaign?" maxWidth="max-w-sm">
        {deleting && (
          <div className="space-y-5">
            <p className="text-sm text-ink/65">
              Deleting <strong className="text-ink">{deleting.campaign_title}</strong> will refund all approved
              supporters their contributed credits. This can&apos;t be undone.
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
