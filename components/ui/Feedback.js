import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function Spinner({ className = "" }) {
  return (
    <div className={cn("flex items-center justify-center py-16", className)}>
      <Loader2 className="size-6 animate-spin text-ink/40" />
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center text-center gap-3 py-16 px-6">
      {Icon && (
        <div className="size-12 rounded-full bg-ink/6 flex items-center justify-center text-ink/40">
          <Icon className="size-5" />
        </div>
      )}
      <div className="space-y-1">
        <p className="font-display font-semibold text-ink">{title}</p>
        {description && <p className="text-sm text-ink/55 max-w-sm">{description}</p>}
      </div>
      {action}
    </div>
  );
}
