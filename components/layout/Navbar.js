"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Flame, Menu, X, ChevronDown, LayoutDashboard, LogOut } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { useAuth } from "@/hooks/useAuth";
import Button from "@/components/ui/Button";
import NotificationBell from "@/components/layout/NotificationBell";
import { formatCredits, initials, cn } from "@/lib/utils";

const GITHUB_URL = process.env.NEXT_PUBLIC_CLIENT_GITHUB_URL || "#";

export default function Navbar() {
  const { user, profile, isAuthenticated, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function onClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-paper/85 backdrop-blur-md border-b border-ink/10">
      <div className="container-foundry flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2 font-display font-bold text-lg tracking-tight">
          <span className="size-7 rounded-control bg-ink text-ember flex items-center justify-center">
            <Flame className="size-4" strokeWidth={2.5} />
          </span>
          Forge
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-ink/75">
          <Link href="/explore" className="hover:text-ink transition-colors">
            Explore Campaigns
          </Link>
          {isAuthenticated && (
            <Link href="/dashboard" className="hover:text-ink transition-colors">
              Dashboard
            </Link>
          )}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden lg:inline-flex items-center gap-1.5 text-xs font-data text-ink/50 hover:text-ink transition-colors px-3 py-2"
          >
            <GithubIcon className="size-3.5" />
            Join as Developer
          </a>

          {!isAuthenticated ? (
            <>
              <Button as={Link} href="/login" variant="ghost" size="sm">
                Log in
              </Button>
              <Button as={Link} href="/register" variant="primary" size="sm">
                Get started
              </Button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-brass-soft text-[#7a5f34] stat-figure text-xs font-medium">
                {formatCredits(profile?.credits ?? 0)}
              </div>
              <NotificationBell />
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setMenuOpen((o) => !o)}
                  className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-control hover:bg-ink/6 transition-colors"
                >
                  <span className="size-8 rounded-full bg-ink text-paper flex items-center justify-center text-xs font-semibold overflow-hidden">
                    {user?.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={user.image} alt="" className="size-full object-cover" />
                    ) : (
                      initials(profile?.name || user?.name || user?.email)
                    )}
                  </span>
                  <ChevronDown className="size-3.5 text-ink/50" />
                </button>
                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-card border border-ink/10 shadow-xl overflow-hidden py-1">
                    <div className="px-3.5 py-2.5 border-b border-ink/10">
                      <p className="text-sm font-medium text-ink truncate">{profile?.name || user?.name}</p>
                      <p className="text-xs text-ink/45 truncate">{user?.email}</p>
                    </div>
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2 px-3.5 py-2.5 text-sm hover:bg-ink/5"
                      onClick={() => setMenuOpen(false)}
                    >
                      <LayoutDashboard className="size-4 text-ink/50" />
                      Dashboard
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
            </>
          )}
        </div>

        <button className="md:hidden p-2" onClick={() => setMobileOpen((o) => !o)} aria-label="Menu">
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-ink/10 bg-paper px-5 py-4 space-y-3">
          <Link href="/explore" className="block text-sm font-medium py-1.5" onClick={() => setMobileOpen(false)}>
            Explore Campaigns
          </Link>
          {isAuthenticated && (
            <Link href="/dashboard" className="block text-sm font-medium py-1.5" onClick={() => setMobileOpen(false)}>
              Dashboard · {formatCredits(profile?.credits ?? 0)}
            </Link>
          )}
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="block text-sm font-medium py-1.5 text-ink/60">
            Join as Developer
          </a>
          <div className={cn("flex gap-2 pt-2", isAuthenticated && "hidden")}>
            <Button as={Link} href="/login" variant="outline" size="sm" className="flex-1 justify-center" onClick={() => setMobileOpen(false)}>
              Log in
            </Button>
            <Button as={Link} href="/register" variant="primary" size="sm" className="flex-1 justify-center" onClick={() => setMobileOpen(false)}>
              Get started
            </Button>
          </div>
          {isAuthenticated && (
            <button onClick={logout} className="flex items-center gap-2 text-sm text-danger py-1.5">
              <LogOut className="size-4" />
              Log out
            </button>
          )}
        </div>
      )}
    </header>
  );
}
