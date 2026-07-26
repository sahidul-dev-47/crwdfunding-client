"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import Button from "@/components/ui/Button";
import { BlueprintArt } from "@/components/home/BlueprintArt";
import { ArrowRight } from "lucide-react";

const slides = [
  {
    eyebrow: "From sketch to shipped",
    title: "Every great build starts as a rough spec.",
    body: "Forge is where creators post the blueprint and supporters chip in the credits to make it real — no polished pitch deck required.",
    cta: { label: "Explore campaigns", href: "/explore" },
    art: "gear",
  },
  {
    eyebrow: "A ledger, not a leap of faith",
    title: "Back projects with credits you can track.",
    body: "Every contribution sits in escrow until the creator confirms it — approved, it funds the build; declined, it's refunded automatically.",
    cta: { label: "See how it works", href: "#how-it-works" },
    art: "ledger",
  },
  {
    eyebrow: "Building in the open",
    title: "Launch your own campaign this week.",
    body: "Set a goal, a minimum pledge, and a deadline. Creators keep 100% control over which contributions to approve.",
    cta: { label: "Start a campaign", href: "/register" },
    art: "crane",
  },
];

export default function Hero() {
  return (
    <section className="relative bg-ink text-paper overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(238,241,236,1) 1px, transparent 1px), linear-gradient(90deg, rgba(238,241,236,1) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        loop
        className="relative"
      >
        {slides.map((s, i) => (
          <SwiperSlide key={i}>
            <div className="container-foundry grid md:grid-cols-2 items-center gap-10 py-20 md:py-28 min-h-[520px]">
              <div>
                <p className="eyebrow mb-4">{s.eyebrow}</p>
                <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.05] tracking-tight max-w-lg">
                  {s.title}
                </h1>
                <p className="text-paper/65 mt-5 max-w-md leading-relaxed">{s.body}</p>
                <div className="mt-8">
                  <Button as={Link} href={s.cta.href} variant="primary" size="lg" className="gap-2">
                    {s.cta.label}
                    <ArrowRight className="size-4" />
                  </Button>
                </div>
              </div>
              <div className="hidden md:flex justify-center">
                <BlueprintArt variant={s.art} className="w-72 h-72" />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
