"use client";

import { useState } from "react";
import { Flag } from "lucide-react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { Field, Textarea } from "@/components/ui/Field";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/Toast";

export default function ReportCampaignButton({ campaign }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const toast = useToast();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!reason.trim()) return;
    setSubmitting(true);
    try {
      await api.post("/reports", {
        campaign_id: campaign._id,
        campaign_title: campaign.campaign_title,
        reason,
      });
      toast.success("Report submitted — the admin team will take a look.");
      setOpen(false);
      setReason("");
    } catch (err) {
      toast.error(err.message || "Could not submit report");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 text-xs text-ink/40 hover:text-danger transition-colors"
      >
        <Flag className="size-3.5" />
        Report this campaign
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title="Report suspicious campaign">
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-sm text-ink/60">
            Tell us why &quot;{campaign.campaign_title}&quot; looks suspicious or fraudulent. The admin team reviews every
            report.
          </p>
          <Field label="Reason" required>
            <Textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="What made you flag this campaign?"
              required
            />
          </Field>
          <Button type="submit" variant="danger" loading={submitting} className="w-full justify-center">
            Submit report
          </Button>
        </form>
      </Modal>
    </>
  );
}
