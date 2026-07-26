"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Flame, Mail, Lock } from "lucide-react";
import { signIn } from "@/lib/auth-client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/components/ui/Toast";
import Button from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/Field";

export default function LoginPage() {
  const router = useRouter();
  const toast = useToast();
  const { refreshProfile } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const { error: authError } = await signIn.email({ email, password });
      if (authError) {
        setError("Incorrect email or password");
        return;
      }
      await refreshProfile();
      router.push("/dashboard");
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogle() {
    await signIn.social({ provider: "google", callbackURL: "/onboarding" });
  }

  return (
    <div className="container-foundry py-16 max-w-md min-h-[70vh]">
      <Link href="/" className="flex items-center gap-2 font-display font-bold text-lg mb-8">
        <span className="size-7 rounded-control bg-ink text-ember flex items-center justify-center">
          <Flame className="size-4" strokeWidth={2.5} />
        </span>
        Forge
      </Link>

      <h1 className="font-display font-bold text-2xl sm:text-3xl">Welcome back</h1>
      <p className="text-ink/55 text-sm mt-2 mb-8">Log in to keep backing what you believe in.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Email" required>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-ink/35" />
            <Input
              className="pl-10"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>
        </Field>

        <Field label="Password" required error={error}>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-ink/35" />
            <Input
              className="pl-10"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
        </Field>

        <Button type="submit" size="lg" className="w-full justify-center" loading={submitting}>
          Log in
        </Button>
      </form>

      <div className="flex items-center gap-3 my-6">
        <div className="h-px bg-ink/10 flex-1" />
        <span className="text-xs text-ink/40">or</span>
        <div className="h-px bg-ink/10 flex-1" />
      </div>

      <Button variant="outline" size="lg" className="w-full justify-center gap-2" onClick={handleGoogle}>
        <GoogleIcon />
        Continue with Google
      </Button>

      <p className="text-sm text-ink/55 text-center mt-8">
        New to Forge?{" "}
        <Link href="/register" className="text-ember-dim font-medium hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A10.99 10.99 0 0012 23z" />
      <path fill="#FBBC05" d="M5.84 14.09A6.6 6.6 0 015.5 12c0-.73.13-1.43.34-2.09V7.07H2.18A10.99 10.99 0 001 12c0 1.77.43 3.45 1.18 4.93l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1a10.99 10.99 0 00-9.82 6.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}
