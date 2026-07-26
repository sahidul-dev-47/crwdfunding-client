"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/Toast";
import Button from "@/components/ui/Button";
import { Field, Input, Textarea, Select } from "@/components/ui/Field";
import ImageUpload from "@/components/ui/ImageUpload";

const CATEGORIES = ["Technology", "Art", "Community", "Health", "Education", "Environment"];

const empty = {
  campaign_title: "",
  campaign_story: "",
  category: "Technology",
  funding_goal: "",
  minimum_contribution: "",
  deadline: "",
  reward_info: "",
  campaign_image_url: "",
};

export default function AddCampaignPage() {
  const router = useRouter();
  const toast = useToast();
  const [form, setForm] = useState(empty);
  const [submitting, setSubmitting] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/campaigns", form);
      toast.success("Campaign submitted — it'll go live once the admin team approves it.");
      router.push("/dashboard/my-campaigns");
    } catch (err) {
      toast.error(err.message || "Could not create campaign");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5">
      <ImageUpload value={form.campaign_image_url} onChange={(url) => update("campaign_image_url", url)} label="Cover image" />

      <Field label="Campaign title" required>
        <Input
          required
          value={form.campaign_title}
          onChange={(e) => update("campaign_title", e.target.value)}
          placeholder="Help us build a solar-powered water pump"
        />
      </Field>

      <Field label="Campaign story" required hint="Describe what you're building and why it matters">
        <Textarea
          required
          rows={7}
          value={form.campaign_story}
          onChange={(e) => update("campaign_story", e.target.value)}
          placeholder="Tell backers what this campaign is about…"
        />
      </Field>

      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Category" required>
          <Select value={form.category} onChange={(e) => update("category", e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Deadline" required>
          <Input
            type="date"
            required
            min={new Date().toISOString().split("T")[0]}
            value={form.deadline}
            onChange={(e) => update("deadline", e.target.value)}
          />
        </Field>
        <Field label="Funding goal" required hint="In credits">
          <Input
            type="number"
            min={1}
            required
            value={form.funding_goal}
            onChange={(e) => update("funding_goal", e.target.value)}
            placeholder="1000"
          />
        </Field>
        <Field label="Minimum contribution" required hint="Smallest pledge a supporter can make">
          <Input
            type="number"
            min={1}
            required
            value={form.minimum_contribution}
            onChange={(e) => update("minimum_contribution", e.target.value)}
            placeholder="10"
          />
        </Field>
      </div>

      <Field label="Reward info" hint="What supporters receive for pledging">
        <Textarea
          rows={3}
          value={form.reward_info}
          onChange={(e) => update("reward_info", e.target.value)}
          placeholder="Early backers get their name in the credits, plus a prototype unit at cost."
        />
      </Field>

      <Button type="submit" size="lg" loading={submitting}>
        Submit for approval
      </Button>
    </form>
  );
}
