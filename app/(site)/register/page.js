"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Flame, Eye, EyeOff, Mail, Lock, User } from "lucide-react";
import Button from "@/components/ui/Button";
import { Field, Input, Select } from "@/components/ui/Field";
import ImageUpload from "@/components/ui/ImageUpload";
import { signUp, signIn } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/Toast";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterPage() {
  const router = useRouter();
  const toast = useToast();
  const [form, setForm] = useState({ name: "", email: "", photoURL: "", password: "", role: "Supporter" });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Enter your full name";
    if (!EMAIL_RE.test(form.email)) next.email = "Enter a valid email address";
    if (form.password.length < 6) next.password = "Use at least 6 characters";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const { error } = await signUp.email({
        email: form.email,
        password: form.password,
        name: form.name,
        image: form.photoURL || undefined,
      });

      if (error) {
        if (error.status === 422 || /exist/i.test(error.message || "")) {
          setErrors({ email: "An account with this email already exists" });
        } else {
          toast.error(error.message || "Could not create your account");
        }
        setLoading(false);
        return;
      }

      await api.post("/users", { name: form.name, photoURL: form.photoURL, role: form.role });
      toast.success(`Welcome to Forge — you start with ${form.role === "Supporter" ? 50 : 20} credits`);
      router.push("/dashboard");
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setGoogleLoading(true);
    await signIn.social({ provider: "google", callbackURL: "/onboarding" });
  }

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center py-14 px-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <Link href="/" className="flex items-center gap-2 font-display font-bold text-lg">
            <span className="size-8 rounded-control bg-ink text-ember flex items-center justify-center">
              <Flame className="size-4" strokeWidth={2.5} />
            </span>
            Forge
          </Link>
        </div>

        <div className="bg-white/70 border border-ink/10 rounded-card p-6 sm:p-8">
          <h1 className="font-display font-bold text-2xl text-center">Create your account</h1>
          <p className="text-sm text-ink/55 text-center mt-1.5">Back a campaign or launch your own.</p>

          <button
            onClick={handleGoogle}
            disabled={googleLoading}
            className="w-full flex items-center justify-center gap-2.5 border border-ink/15 rounded-control py-2.5 mt-6 text-sm font-medium hover:bg-ink/5 transition-colors disabled:opacity-50"
          >
            <GoogleIcon />
            {googleLoading ? "Redirecting…" : "Continue with Google"}
          </button>

          <div className="flex items-center gap-3 my-6">
            <div className="h-px bg-ink/10 flex-1" />
            <span className="text-xs text-ink/40">or with email</span>
            <div className="h-px bg-ink/10 flex-1" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Field label="Full name" required error={errors.name}>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-ink/35" />
                <Input className="pl-10" value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Jordan Alvarez" />
              </div>
            </Field>

            <Field label="Email" required error={errors.email}>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-ink/35" />
                <Input className="pl-10" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" />
              </div>
            </Field>

            <ImageUpload
              value={form.photoURL}
              onChange={(url) => update("photoURL", url)}
              label="Profile picture"
              aspect="aspect-[3/1]"
            />

            <Field label="Password" required error={errors.password} hint={!errors.password && "At least 6 characters"}>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-ink/35" />
                <Input
                  className="pl-10 pr-10"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => update("password", e.target.value)}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink/35 hover:text-ink/60"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </Field>

            <Field label="I want to join as" required>
              <Select value={form.role} onChange={(e) => update("role", e.target.value)}>
                <option value="Supporter">Supporter — back campaigns (starts with 50 credits)</option>
                <option value="Creator">Creator — launch campaigns (starts with 20 credits)</option>
              </Select>
            </Field>

            <Button type="submit" loading={loading} className="w-full justify-center mt-2">
              Create account
            </Button>
          </form>

          <p className="text-center text-sm text-ink/55 mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-ember-dim font-medium hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4">
      <path fill="#4285F4" d="M23.5 12.3c0-.86-.08-1.68-.22-2.47H12v4.68h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.87c2.27-2.09 3.56-5.17 3.56-8.84Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.9l-3.87-3c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.27a12 12 0 0 0 0 10.78l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.27 6.61l4 3.1C6.22 6.86 8.87 4.75 12 4.75Z" />
    </svg>
  );
}
