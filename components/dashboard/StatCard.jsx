import { cn } from "@/lib/utils";

export default function StatCard({ icon: Icon, label, value, tone = "ink" }) {
  const toneClasses = {
    ink: "text-ink",
    ember: "text-ember-dim",
    ledger: "text-ledger-dim",
    brass: "text-[#7a5f34]",
  };

  return (
    <div className="bg-white/60 border border-ink/10 rounded-card p-5">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-data uppercase tracking-wide text-ink/45">{label}</span>
        {Icon && <Icon className="size-4 text-ink/30" />}
      </div>
      <p className={cn("font-display font-bold text-3xl stat-figure", toneClasses[tone])}>{value}</p>
    </div>
  );
}
