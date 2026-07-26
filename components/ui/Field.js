"use client";

import { cn } from "@/lib/utils";

export function Field({ label, hint, error, required, children, className = "" }) {
  return (
    <label className={cn("block", className)}>
      {label && (
        <span className="block text-sm font-medium text-ink mb-1.5">
          {label}
          {required && <span className="text-ember ml-0.5">*</span>}
        </span>
      )}
      {children}
      {hint && !error && <span className="block text-xs text-ink/50 mt-1.5">{hint}</span>}
      {error && <span className="block text-xs text-danger mt-1.5">{error}</span>}
    </label>
  );
}

const baseControl =
  "w-full rounded-control border border-ink/15 bg-white/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 outline-none transition-colors focus:border-ember";

export function Input({ className = "", ...props }) {
  return <input className={cn(baseControl, className)} {...props} />;
}

export function Textarea({ className = "", rows = 5, ...props }) {
  return <textarea rows={rows} className={cn(baseControl, "resize-y", className)} {...props} />;
}

export function Select({ className = "", children, ...props }) {
  return (
    <select className={cn(baseControl, "appearance-none bg-no-repeat", className)} {...props}>
      {children}
    </select>
  );
}
