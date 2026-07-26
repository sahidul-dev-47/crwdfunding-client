"use client";

import { useEffect, useState } from "react";
import { Users, UserCog, Coins, Receipt } from "lucide-react";
import { api } from "@/lib/api";
import StatCard from "@/components/dashboard/StatCard";
import { formatCredits } from "@/lib/utils";

export default function AdminHomePage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/stats/admin").then(setStats).catch(() => setStats({}));
  }, []);

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard icon={Users} label="Total supporters" value={stats?.totalSupporters ?? "—"} tone="ink" />
      <StatCard icon={UserCog} label="Total creators" value={stats?.totalCreators ?? "—"} tone="ember" />
      <StatCard icon={Coins} label="Total available credits" value={stats ? formatCredits(stats.totalAvailableCredits) : "—"} tone="brass" />
      <StatCard icon={Receipt} label="Payments processed" value={stats?.totalPayments ?? "—"} tone="ledger" />
    </div>
  );
}
