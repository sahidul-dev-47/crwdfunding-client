"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Flame } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import Button from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Feedback";
import { useToast } from "@/components/ui/Toast";

export default function OnboardingPage() {
  const router = useRouter();
  const toast = useToast();
  const { user, profile, loading, refreshProfile } = useAuth();
  const [role, setRole] = useState("Supporter");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
    if (!loading && profile) router.replace("/dashboard");
  }, [loading, user, profile, router]);

  async function handleContinue() {
    setSubmitting(true);
    try {
      await api.post("/users", { name: user.name, photoURL: user.image || "", role });
      await refreshProfile();
      toast.success(`Welcome to Forge — ${role === "Supporter" ? "50" : "20"} credits added.`);
      router.push("/dashboard");
    } catch (err) {
      toast.error(err.message || "Could not finish setting up your account");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading || !user) return <Spinner className="min-h-[60vh]" />;

  return (
    <div className="container-foundry py-16 sm:py-24 max-w-md min-h-[70vh]">
      <div className="flex items-center gap-2 font-display font-bold text-lg mb-10">
        <span className="size-7 rounded-control bg-ink text-ember flex items-center justify-center">
          <Flame className="size-4" strokeWidth={2.5} />
        </span>
        Forge
      </div>

      <h1 className="font-display font-bold text-2xl sm:text-3xl mb-2">One more thing, {user.name?.split(" ")[0]}</h1>
      <p className="text-ink/55 text-sm mb-8">Choose how you&apos;ll use Forge — you can&apos;t change this later.</p>

      <div className="grid gap-3">
        {[
          { value: "Supporter", desc: "Back campaigns with credits. Starts with 50 credits." },
          { value: "Creator", desc: "Launch and manage your own campaigns. Starts with 20 credits." },
        ].map((opt) => (
          <button
            key={opt.value}
            onClick={() => setRole(opt.value)}
            className={`text-left rounded-card border px-5 py-4 transition-colors ${
              role === opt.value ? "border-ember bg-ember-soft" : "border-ink/15 hover:border-ink/30"
            }`}
          >
            <p className="font-display font-semibold text-ink">{opt.value}</p>
            <p className="text-sm text-ink/55 mt-1">{opt.desc}</p>
          </button>
        ))}
      </div>

      <Button size="lg" loading={submitting} onClick={handleContinue} className="w-full justify-center mt-8">
        Continue to dashboard
      </Button>
    </div>
  );
}
