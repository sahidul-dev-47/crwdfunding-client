"use client";

import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

const VARIANTS = {
  primary:
    "bg-ember text-paper hover:bg-ember-dim shadow-[0_1px_0_rgba(0,0,0,0.08)]",
  dark: "bg-ink text-paper hover:bg-ink-soft",
  outline: "bg-transparent text-ink border border-ink/20 hover:border-ink/50",
  ghost: "bg-transparent text-ink hover:bg-ink/5",
  danger: "bg-danger text-paper hover:bg-danger/90",
  ledger: "bg-ledger text-paper hover:bg-ledger-dim",
};

const SIZES = {
  sm: "text-sm px-3 py-1.5 gap-1.5",
  md: "text-sm px-4 py-2.5 gap-2",
  lg: "text-base px-6 py-3.5 gap-2",
};

export default function Button({
  as: Tag = "button",
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  children,
  ...props
}) {
  return (
    <Tag
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center font-medium rounded-control transition-colors duration-150",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        VARIANTS[variant],
        SIZES[size],
        className
      )}
      {...props}
    >
      {loading && <Loader2 className="size-4 animate-spin" />}
      {children}
    </Tag>
  );
}
