"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CampaignCard from "@/components/campaign/CampaignCard";
import { Spinner, EmptyState } from "@/components/ui/Feedback";
import { Flame } from "lucide-react";

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export default function TopFunded() {
  const [campaigns, setCampaigns] = useState(null);

  useEffect(() => {
    fetch(`${SERVER_URL}/campaigns/top-funded`)
      .then((r) => r.json())
      .then(setCampaigns)
      .catch(() => setCampaigns([]));
  }, []);

  return (
    <section className="container-foundry py-20">
      <div className="flex items-end justify-between mb-8 gap-4">
        <div>
          <p className="eyebrow mb-2">Leading the shop floor</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl">Top funded campaigns</h2>
        </div>
        <Link href="/explore" className="hidden sm:flex items-center gap-1 text-sm font-medium text-ember-dim hover:gap-1.5 transition-all">
          View all <ArrowRight className="size-4" />
        </Link>
      </div>

      {campaigns === null ? (
        <Spinner />
      ) : campaigns.length === 0 ? (
        <EmptyState icon={Flame} title="No funded campaigns yet" description="Be the first to back a project." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {campaigns.map((c) => (
            <CampaignCard key={c._id} campaign={c} />
          ))}
        </div>
      )}
    </section>
  );
}
