"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Spinner } from "@/components/ui/Feedback";

const ROLE_HOME = {
  Supporter: "/dashboard/supporter-home",
  Creator: "/dashboard/creator-home",
  Admin: "/dashboard/admin-home",
};

export default function DashboardIndexPage() {
  const router = useRouter();
  const { role } = useAuth();

  useEffect(() => {
    if (role) router.replace(ROLE_HOME[role] || "/dashboard/supporter-home");
  }, [role, router]);

  return <Spinner className="min-h-[60vh]" />;
}
