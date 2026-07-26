"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { Calendar, Gift, User, ArrowLeft } from "lucide-react";
import Gauge from "@/components/ui/Gauge";
import { Badge } from "@/components/ui/Card";
import { Spinner, EmptyState } from "@/components/ui/Feedback";
import Button from "@/components/ui/Button";
import ContributionForm from "@/components/campaign/ContributionForm";
import ReportCampaignButton from "@/components/campaign/ReportCampaignButton";
import { useAuth } from "@/hooks/useAuth";
import { formatDate, daysLeft } from "@/lib/utils";

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export default function CampaignDetailsPage({ params }) {
  const { id } = use(params);
  const { isAuthenticated, role, loading: authLoading } = useAuth();
  const [campaign, setCampaign] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const load = () => {
    fetch(`${SERVER_URL}/campaigns/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then(setCampaign)
      .catch(() => setNotFound(true));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (notFound) {
    return (
      <div className="container-foundry py-24">
        <EmptyState title="Campaign not found" description="It may have been removed or the link is incorrect." />
      </div>
    );
  }

  if (!campaign) return <Spinner className="min-h-[60vh]" />;

  const left = daysLeft(campaign.deadline);
  const isActive = campaign.status === "approved" && left > 0;

  return (
    <div className="container-foundry py-10">
      <Link href="/explore" className="inline-flex items-center gap-1.5 text-sm text-ink/50 hover:text-ink mb-6">
        <ArrowLeft className="size-4" />
        Back to explore
      </Link>

      <div className="grid lg:grid-cols-[1fr_360px] gap-10">
        <div>
          <div className="aspect-[16/9] bg-ink/5 rounded-card overflow-hidden mb-6">
            {campaign.campaign_image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={campaign.campaign_image_url} alt="" className="size-full object-cover" />
            ) : (
              <div className="size-full flex items-center justify-center text-ink/20 font-display text-5xl">
                {campaign.campaign_title?.[0]?.toUpperCase()}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 mb-3">
            <Badge tone="brass">{campaign.category}</Badge>
            {campaign.status !== "approved" && <Badge tone="neutral">{campaign.status}</Badge>}
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-4xl leading-tight mb-4">{campaign.campaign_title}</h1>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink/55 mb-8">
            <span className="flex items-center gap-1.5">
              <User className="size-4" /> {campaign.creator_name}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="size-4" /> Ends {formatDate(campaign.deadline)}
            </span>
            {campaign.reward_info && (
              <span className="flex items-center gap-1.5">
                <Gift className="size-4" /> Reward available
              </span>
            )}
          </div>

          <div className="hairline mb-8" />

          <div className="prose-content space-y-4 text-ink/75 leading-relaxed whitespace-pre-wrap">
            {campaign.campaign_story}
          </div>

          {campaign.reward_info && (
            <div className="mt-8 bg-brass-soft border border-brass/25 rounded-card p-5">
              <p className="eyebrow mb-2 text-[#7a5f34]">What backers receive</p>
              <p className="text-sm text-ink/75 leading-relaxed">{campaign.reward_info}</p>
            </div>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 h-fit space-y-5">
          <div className="bg-white/70 border border-ink/10 rounded-card p-6">
            <Gauge raised={campaign.amount_raised} goal={campaign.funding_goal} />

            <div className="hairline my-5" />

            {!isActive ? (
              <p className="text-sm text-ink/50 text-center py-2">
                {campaign.status !== "approved" ? "This campaign isn't accepting pledges yet." : "This campaign has ended."}
              </p>
            ) : !isAuthenticated ? (
              <div className="text-center space-y-3">
                <p className="text-sm text-ink/60">Log in to back this campaign.</p>
                <Button as={Link} href="/login" className="w-full justify-center">
                  Log in to pledge
                </Button>
              </div>
            ) : role !== "Supporter" ? (
              <p className="text-sm text-ink/50 text-center py-2">
                Only supporter accounts can pledge credits to a campaign.
              </p>
            ) : (
              <ContributionForm campaign={campaign} onContributed={load} />
            )}
          </div>

          {isAuthenticated && role === "Supporter" && (
            <div className="text-center">
              <ReportCampaignButton campaign={campaign} />
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
