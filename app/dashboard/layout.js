"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardTopbar from "@/components/dashboard/DashboardTopbar";
import { Spinner } from "@/components/ui/Feedback";

const TITLES = {
  "supporter-home": "Home",
  "creator-home": "Home",
  "admin-home": "Home",
  "my-contributions": "My Contributions",
  "purchase-credit": "Purchase Credit",
  "payment-history": "Payment History",
  "contributions-review": "Contributions to Review",
  "add-campaign": "Add New Campaign",
  "my-campaigns": "My Campaigns",
  withdrawals: "Withdrawals",
  "campaign-approvals": "Campaign Approvals",
  "withdrawal-requests": "Withdrawal Requests",
  "manage-users": "Manage Users",
  "manage-campaigns": "Manage Campaigns",
  reports: "Reports",
};

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, needsOnboarding, role, loading } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (loading) return;
    if (!isAuthenticated) router.replace("/login");
    else if (needsOnboarding) router.replace("/onboarding");
  }, [loading, isAuthenticated, needsOnboarding, router]);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional: close mobile nav on route change
  useEffect(() => setMobileOpen(false), [pathname]);

  if (loading || !isAuthenticated || needsOnboarding || !role) {
    return <Spinner className="min-h-screen" />;
  }

  const slug = pathname.split("/").filter(Boolean).pop();
  const title = TITLES[slug] || "Dashboard";

  return (
    <div className="flex bg-paper min-h-screen">
      <DashboardSidebar role={role} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex-1 min-w-0">
        <DashboardTopbar onMenuClick={() => setMobileOpen(true)} title={title} />
        <main className="p-4 sm:p-6 lg:p-8 max-w-6xl">{children}</main>
      </div>
    </div>
  );
}
