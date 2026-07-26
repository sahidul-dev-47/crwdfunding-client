import { cn, formatCredits, percentFunded } from "@/lib/utils";

/**
 * The platform's signature visual element. Standard rounded progress bars
 * are the generic answer for "funding progress" — instead this reads like
 * a pressure gauge on workshop equipment: tick marks along the track and
 * a brass marker sitting right at the current fill line.
 */
export default function Gauge({ raised = 0, goal = 0, size = "md", showLabel = true, className = "" }) {
  const pct = percentFunded(raised, goal);
  const funded = pct >= 100;
  const height = size === "sm" ? "h-2" : "h-2.5";

  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn(
          "relative w-full rounded-pill overflow-hidden bg-ink/8",
          height
        )}
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(23,25,27,0.16) 0 1px, transparent 1px 10%)",
        }}
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={cn(
            "absolute inset-y-0 left-0 rounded-pill transition-[width] duration-500 ease-out",
            funded ? "bg-ledger" : "bg-ember"
          )}
          style={{ width: `${pct}%` }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 size-2.5 rotate-45 bg-brass border border-white/70 shadow-sm transition-[left] duration-500 ease-out"
          style={{ left: `calc(${pct}% - 5px)` }}
        />
      </div>

      {showLabel && (
        <div className="flex items-baseline justify-between mt-2 stat-figure text-xs text-ink/60">
          <span className="text-ink font-medium">{formatCredits(raised)}</span>
          <span>
            {pct}% of {formatCredits(goal)}
          </span>
        </div>
      )}
    </div>
  );
}
