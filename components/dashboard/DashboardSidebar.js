"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Compass,
  Wallet,
  CreditCard,
  Receipt,
  ClipboardList,
  PlusCircle,
  FolderKanban,
  Landmark,
  ShieldCheck,
  Users,
  Boxes,
  Flag,
  Flame,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = {
  Supporter: [
    { href: "/dashboard/supporter-home", label: "Home", icon: LayoutDashboard },
    { href: "/explore", label: "Explore Campaigns", icon: Compass },
    { href: "/dashboard/my-contributions", label: "My Contributions", icon: Receipt },
    { href: "/dashboard/purchase-credit", label: "Purchase Credit", icon: CreditCard },
    { href: "/dashboard/payment-history", label: "Payment History", icon: Wallet },
  ],
  Creator: [
    { href: "/dashboard/creator-home", label: "Home", icon: LayoutDashboard },
    { href: "/dashboard/contributions-review", label: "Contributions to Review", icon: ClipboardList },
    { href: "/dashboard/add-campaign", label: "Add New Campaign", icon: PlusCircle },
    { href: "/dashboard/my-campaigns", label: "My Campaigns", icon: FolderKanban },
    { href: "/dashboard/withdrawals", label: "Withdrawals", icon: Landmark },
    { href: "/dashboard/payment-history", label: "Payment History", icon: Wallet },
  ],
  Admin: [
    { href: "/dashboard/admin-home", label: "Home", icon: LayoutDashboard },
    { href: "/dashboard/campaign-approvals", label: "Campaign Approvals", icon: ShieldCheck },
    { href: "/dashboard/withdrawal-requests", label: "Withdrawal Requests", icon: Landmark },
    { href: "/dashboard/manage-users", label: "Manage Users", icon: Users },
    { href: "/dashboard/manage-campaigns", label: "Manage Campaigns", icon: Boxes },
    { href: "/dashboard/reports", label: "Reports", icon: Flag },
  ],
};

export default function DashboardSidebar({ role, mobileOpen, onClose }) {
  const pathname = usePathname();
  const items = NAV[role] || [];

  const content = (
    <>
      <div className="flex items-center justify-between px-5 h-16 border-b border-ink-line shrink-0">
        <Link href="/" className="flex items-center gap-2 font-display font-bold text-paper">
          <span className="size-7 rounded-control bg-ember text-ink flex items-center justify-center">
            <Flame className="size-4" strokeWidth={2.5} />
          </span>
          Forge
        </Link>
        <button onClick={onClose} className="lg:hidden text-paper/60">
          <X className="size-5" />
        </button>
      </div>

      <nav className="p-3 space-y-1 overflow-y-auto flex-1">
        {items.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 px-3.5 py-2.5 rounded-control text-sm font-medium transition-colors",
                active ? "bg-ember text-paper" : "text-paper/65 hover:bg-white/5 hover:text-paper"
              )}
            >
              <Icon className="size-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-ink-line">
        <p className="text-xs text-paper/35 font-data">Signed in as {role}</p>
      </div>
    </>
  );

  return (
    <>
      <aside className="hidden lg:flex flex-col w-64 bg-ink shrink-0 h-screen sticky top-0">{content}</aside>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-ink/60" onClick={onClose} />
          <aside className="relative flex flex-col w-72 bg-ink h-full">{content}</aside>
        </div>
      )}
    </>
  );
}
