export function cn(...parts) {
  return parts.filter(Boolean).join(" ");
}

export function formatCredits(value) {
  const n = Number(value) || 0;
  return `${n.toLocaleString("en-US")} cr`;
}

export function formatDollars(value) {
  const n = Number(value) || 0;
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatDate(value) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export function daysLeft(deadline) {
  if (!deadline) return null;
  const diff = new Date(deadline).getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function percentFunded(raised, goal) {
  if (!goal || goal <= 0) return 0;
  return Math.min(100, Math.round(((raised || 0) / goal) * 100));
}

export function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}
