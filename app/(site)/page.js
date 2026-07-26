"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/home/Hero";
import TopFunded from "@/components/home/TopFunded";
import HowItWorks from "@/components/home/HowItWorks";
import Categories from "@/components/home/Categories";
import Impact from "@/components/home/Impact";
import Testimonials from "@/components/home/Testimonials";
import Button from "@/components/ui/Button";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TopFunded />
      <HowItWorks />
      <Categories />
      <Impact />
      <Testimonials />

      <section className="container-foundry py-20 text-center">
        <p className="eyebrow mb-3">Ready when you are</p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl max-w-lg mx-auto leading-tight">
          Have a build worth backing?
        </h2>
        <p className="text-ink/60 mt-4 max-w-md mx-auto">
          Set a goal, a deadline, and a minimum pledge. Your first 20 credits are on us.
        </p>
        <div className="mt-8">
          <Button as={Link} href="/register" size="lg" className="gap-2">
            Start a campaign <ArrowRight className="size-4" />
          </Button>
        </div>
      </section>
    </>
  );
}
