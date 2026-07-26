import Link from "next/link";
import { Clock, ArrowUpRight } from "lucide-react";
import Gauge from "@/components/ui/Gauge";
import { Badge } from "@/components/ui/Card";
import { daysLeft } from "@/lib/utils";

export default function CampaignCard({ campaign }) {
  const {
    _id,
    campaign_title,
    campaign_image_url,
    category,
    creator_name,
    funding_goal,
    amount_raised,
    deadline,
  } = campaign;

  const left = daysLeft(deadline);

  return (
    <Link
      href={`/campaigns/${_id}`}
      className="group block bg-white/60 border border-ink/10 rounded-card overflow-hidden hover:border-ink/25 hover:-translate-y-0.5 transition-all duration-200"
    >
      <div className="relative aspect-[16/10] bg-ink/5 overflow-hidden">
        {campaign_image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={campaign_image_url}
            alt=""
            className="size-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        ) : (
          <div className="size-full flex items-center justify-center text-ink/20 font-display text-3xl">
            {campaign_title?.[0]?.toUpperCase()}
          </div>
        )}
        <div className="absolute top-3 left-3">
          <Badge tone="brass">{category}</Badge>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-display font-semibold text-ink leading-snug line-clamp-2 group-hover:text-ember-dim transition-colors">
            {campaign_title}
          </h3>
          <p className="text-xs text-ink/50 mt-1">by {creator_name}</p>
        </div>

        <Gauge raised={amount_raised} goal={funding_goal} size="sm" />

        <div className="flex items-center justify-between pt-1 text-xs text-ink/50">
          <span className="flex items-center gap-1 stat-figure">
            <Clock className="size-3.5" />
            {left != null && left > 0 ? `${left} days left` : "Ending soon"}
          </span>
          <span className="flex items-center gap-1 text-ember-dim font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            View <ArrowUpRight className="size-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
