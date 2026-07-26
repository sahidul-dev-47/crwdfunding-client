"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, ChevronDown, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import NotificationBell from "@/components/layout/NotificationBell";
import { formatCredits, initials } from "@/lib/utils";

export default function DashboardTopbar({ onMenuClick, title }) {
  const { user, profile, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setMenuOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-paper/90 backdrop-blur-md border-b border-ink/10 h-16 flex items-center justify-between px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="lg:hidden p-2 -ml-2 text-ink/70">
          <Menu className="size-5" />
        </button>
        <h1 className="font-display font-semibold text-lg text-ink hidden sm:block">{title}</h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <Link
          href="/dashboard/purchase-credit"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-brass-soft text-[#7a5f34] stat-figure text-xs font-medium hover:opacity-80 transition-opacity"
        >
          {formatCredits(profile?.credits ?? 0)}
        </Link>
        <NotificationBell />
        <div className="relative" ref={ref}>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-2 pl-1 pr-1.5 sm:pr-2 py-1 rounded-control hover:bg-ink/6 transition-colors"
          >
            <span className="size-8 rounded-full bg-ink text-paper flex items-center justify-center text-xs font-semibold overflow-hidden">
              {user?.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.image} alt="" className="size-full object-cover" />
              ) : (
                initials(profile?.name || user?.name || user?.email)
              )}
            </span>
            <ChevronDown className="size-3.5 text-ink/50 hidden sm:block" />
          </button>
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-white rounded-card border border-ink/10 shadow-xl overflow-hidden py-1">
              <div className="px-3.5 py-2.5 border-b border-ink/10">
                <p className="text-sm font-medium text-ink truncate">{profile?.name || user?.name}</p>
                <p className="text-xs text-ink/45 truncate">{user?.email}</p>
              </div>
              <Link href="/" className="block px-3.5 py-2.5 text-sm hover:bg-ink/5">
                Back to site
              </Link>
              <button
                onClick={logout}
                className="w-full flex items-center gap-2 px-3.5 py-2.5 text-sm text-danger hover:bg-danger-soft"
              >
                <LogOut className="size-4" />
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
