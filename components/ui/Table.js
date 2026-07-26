import { cn } from "@/lib/utils";

export function TableShell({ children, className = "" }) {
  return (
    <div className={cn("border border-ink/10 rounded-card overflow-hidden bg-white/50", className)}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">{children}</table>
      </div>
    </div>
  );
}

export function Thead({ children }) {
  return (
    <thead className="bg-ink text-paper/90">
      <tr className="text-left">{children}</tr>
    </thead>
  );
}

export function Th({ children, className = "" }) {
  return (
    <th className={cn("px-4 py-3 font-medium text-xs uppercase tracking-wide font-data whitespace-nowrap", className)}>
      {children}
    </th>
  );
}

export function Td({ children, className = "" }) {
  return <td className={cn("px-4 py-3.5 align-middle border-t border-ink/8", className)}>{children}</td>;
}

export function Tr({ children, className = "" }) {
  return <tr className={cn("hover:bg-ink/[0.025] transition-colors", className)}>{children}</tr>;
}
