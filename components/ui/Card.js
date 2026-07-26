import { cn } from "@/lib/utils";

export function Card({ className = "", children, ...props }) {
  return (
    <div
      className={cn(
        "bg-white/60 border border-ink/10 rounded-card",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

const BADGE_TONES = {
  neutral: "bg-ink/6 text-ink",
  ember: "bg-ember-soft text-ember-dim",
  ledger: "bg-ledger-soft text-ledger-dim",
  brass: "bg-brass-soft text-[#7a5f34]",
  danger: "bg-danger-soft text-danger",
};

export function Badge({ tone = "neutral", className = "", children }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-1 rounded-pill text-xs font-medium font-data uppercase tracking-wide",
        BADGE_TONES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function statusTone(status) {
  switch (status) {
    case "approved":
      return "ledger";
    case "pending":
      return "brass";
    case "rejected":
    case "suspended":
      return "danger";
    default:
      return "neutral";
  }
}
