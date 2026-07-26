"use client";

import { useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";
import Link from "next/link";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

function timeAgo(value) {
  const diff = Date.now() - new Date(value).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function NotificationBell() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => {
    if (!user?.email) return;
    let cancelled = false;
    const load = async () => {
      try {
        const data = await api.get(`/notifications/${encodeURIComponent(user.email)}`);
        if (!cancelled) {
          setItems(data);
          setLoaded(true);
        }
      } catch {
        // silently ignore — notification bell shouldn't break the page
      }
    };
    load();
    const interval = setInterval(load, 45000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [user?.email]);

  if (!user) return null;

  const unread = items.length;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative p-2 rounded-control hover:bg-ink/6 transition-colors"
        aria-label="Notifications"
      >
        <Bell className="size-[18px] text-ink/70" />
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-ember text-paper text-[10px] font-data flex items-center justify-center">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 max-w-[85vw] bg-white rounded-card border border-ink/10 shadow-xl overflow-hidden z-50">
          <div className="px-4 py-3 border-b border-ink/10">
            <p className="font-display font-semibold text-sm">Notifications</p>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {!loaded ? (
              <p className="text-sm text-ink/50 px-4 py-6 text-center">Loading…</p>
            ) : items.length === 0 ? (
              <p className="text-sm text-ink/50 px-4 py-6 text-center">Nothing yet — you&apos;re all caught up.</p>
            ) : (
              items.map((n) => (
                <Link
                  key={n._id}
                  href={n.actionRoute || "/dashboard"}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 border-b border-ink/6 last:border-0 hover:bg-ink/[0.03] transition-colors"
                >
                  <p className="text-sm text-ink leading-snug">{n.message}</p>
                  <p className="text-xs text-ink/40 mt-1 stat-figure">{timeAgo(n.time)}</p>
                </Link>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
