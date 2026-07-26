"use client";

import { useEffect, useState } from "react";
import { Flag, ShieldOff, CheckCircle2 } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/Toast";
import { TableShell, Thead, Th, Tr, Td } from "@/components/ui/Table";
import { Badge, statusTone } from "@/components/ui/Card";
import { Spinner, EmptyState } from "@/components/ui/Feedback";
import { formatDate } from "@/lib/utils";

export default function ReportsPage() {
  const toast = useToast();
  const [reports, setReports] = useState(null);
  const [actingId, setActingId] = useState(null);

  const load = () => api.get("/reports").then(setReports).catch(() => setReports([]));
  useEffect(() => {
    load();
  }, []);

  async function handleSuspend(report) {
    setActingId(report._id);
    try {
      await api.patch(`/campaigns/suspend/${report.campaign_id}`);
      await api.patch(`/reports/resolve/${report._id}`);
      toast.success("Campaign suspended and report resolved");
      setReports((r) => r.map((x) => (x._id === report._id ? { ...x, status: "resolved" } : x)));
    } catch (err) {
      toast.error(err.message || "Could not suspend campaign");
    } finally {
      setActingId(null);
    }
  }

  async function handleDismiss(report) {
    setActingId(report._id);
    try {
      await api.patch(`/reports/resolve/${report._id}`);
      setReports((r) => r.map((x) => (x._id === report._id ? { ...x, status: "resolved" } : x)));
      toast.success("Report marked as resolved");
    } catch (err) {
      toast.error(err.message || "Could not update report");
    } finally {
      setActingId(null);
    }
  }

  if (reports === null) return <Spinner />;
  if (reports.length === 0) return <EmptyState icon={Flag} title="No reports" description="Reported campaigns will show up here." />;

  return (
    <TableShell>
      <Thead>
        <Th>Reporter</Th>
        <Th>Campaign</Th>
        <Th>Reason</Th>
        <Th>Date</Th>
        <Th>Status</Th>
        <Th></Th>
      </Thead>
      <tbody>
        {reports.map((r) => (
          <Tr key={r._id}>
            <Td className="text-ink/60">{r.reporter_name}</Td>
            <Td className="font-medium text-ink max-w-[180px] truncate">{r.campaign_title}</Td>
            <Td className="text-ink/60 max-w-[260px]">
              <p className="line-clamp-2">{r.reason}</p>
            </Td>
            <Td className="text-ink/50 stat-figure">{formatDate(r.date)}</Td>
            <Td>
              <Badge tone={statusTone(r.status)}>{r.status}</Badge>
            </Td>
            <Td>
              {r.status === "pending" && (
                <div className="flex items-center gap-1.5 justify-end">
                  <button
                    onClick={() => handleSuspend(r)}
                    disabled={actingId === r._id}
                    className="p-2 rounded-control hover:bg-danger-soft text-danger disabled:opacity-40"
                    aria-label="Suspend campaign"
                    title="Suspend campaign"
                  >
                    <ShieldOff className="size-4" />
                  </button>
                  <button
                    onClick={() => handleDismiss(r)}
                    disabled={actingId === r._id}
                    className="p-2 rounded-control hover:bg-ink/6 text-ink/50 disabled:opacity-40"
                    aria-label="Dismiss report"
                    title="Dismiss report"
                  >
                    <CheckCircle2 className="size-4" />
                  </button>
                </div>
              )}
            </Td>
          </Tr>
        ))}
      </tbody>
    </TableShell>
  );
}
