"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FolderKanban, Activity, Coins, ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import StatCard from "@/components/dashboard/StatCard";
import Button from "@/components/ui/Button";
import { formatCredits } from "@/lib/utils";

export default function CreatorHomePage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!user?.email) return;
    api.get(`/stats/creator/${encodeURIComponent(user.email)}`).then(setStats).catch(() => setStats({}));
  }, [user?.email]);

  return (
    <div className="space-y-8">
      <div className="grid sm:grid-cols-3 gap-4">
        <StatCard icon={FolderKanban} label="Total campaigns" value={stats?.totalCampaigns ?? "—"} tone="ink" />
        <StatCard icon={Activity} label="Active campaigns" value={stats?.activeCampaigns ?? "—"} tone="ember" />
        <StatCard icon={Coins} label="Total raised" value={stats ? formatCredits(stats.totalRaised) : "—"} tone="ledger" />
      </div>

      <div className="bg-white/60 border border-ink/10 rounded-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-display font-semibold text-ink">Pledges waiting on your review</p>
          <p className="text-sm text-ink/55 mt-1">Approve or decline pending contributions to your campaigns.</p>
        </div>
        <Button as={Link} href="/dashboard/contributions-review" className="gap-2 shrink-0">
          Review pledges <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}
