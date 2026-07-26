"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import CampaignCard from "@/components/campaign/CampaignCard";
import { Spinner, EmptyState } from "@/components/ui/Feedback";
import { Input, Select } from "@/components/ui/Field";

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;
const CATEGORIES = ["Technology", "Art", "Community", "Health", "Education", "Environment"];

function ExploreContent() {
  const params = useSearchParams();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(params.get("category") || "");
  const [goalFilter, setGoalFilter] = useState("");
  const [campaigns, setCampaigns] = useState(null);

  useEffect(() => {
    const query = new URLSearchParams();
    if (search) query.set("search", search);
    if (category) query.set("category", category);
    if (goalFilter === "small") query.set("maxGoal", "500");
    if (goalFilter === "medium") {
      query.set("minGoal", "500");
      query.set("maxGoal", "2000");
    }
    if (goalFilter === "large") query.set("minGoal", "2000");

    const handle = setTimeout(() => {
      fetch(`${SERVER_URL}/campaigns/explore?${query.toString()}`)
        .then((r) => r.json())
        .then(setCampaigns)
        .catch(() => setCampaigns([]));
    }, 300);

    return () => clearTimeout(handle);
  }, [search, category, goalFilter]);

  return (
    <div className="container-foundry py-12">
      <p className="eyebrow mb-2">Explore campaigns</p>
      <h1 className="font-display font-bold text-3xl sm:text-4xl mb-8">Find something worth backing</h1>

      <div className="flex flex-col sm:flex-row gap-3 mb-10">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-ink/35" />
          <Input
            className="pl-10"
            placeholder="Search campaigns…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={category} onChange={(e) => setCategory(e.target.value)} className="sm:w-52">
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
        <Select value={goalFilter} onChange={(e) => setGoalFilter(e.target.value)} className="sm:w-52">
          <option value="">Any funding goal</option>
          <option value="small">Under 500 credits</option>
          <option value="medium">500 – 2,000 credits</option>
          <option value="large">Over 2,000 credits</option>
        </Select>
      </div>

      {campaigns === null ? (
        <Spinner />
      ) : campaigns.length === 0 ? (
        <EmptyState
          icon={SlidersHorizontal}
          title="No campaigns match those filters"
          description="Try a different category or clear your search."
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {campaigns.map((c) => (
            <CampaignCard key={c._id} campaign={c} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<Spinner className="min-h-[60vh]" />}>
      <ExploreContent />
    </Suspense>
  );
}
