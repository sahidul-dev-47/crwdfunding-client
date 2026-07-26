"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Quote } from "lucide-react";
import { initials } from "@/lib/utils";

const testimonials = [
  {
    quote:
      "We hit our goal in nine days because backers could see every pending pledge get approved in real time. It felt less like fundraising and more like bookkeeping.",
    name: "Maya Okoro",
    role: "Creator — Loom & Line Studio",
    tone: "ember",
  },
  {
    quote:
      "I like that my credits sit in escrow until the creator actually confirms the pledge. If a campaign stalls, I get the credits back automatically — no waiting on a refund request.",
    name: "Daniyar Suleimenov",
    role: "Supporter, 14 campaigns backed",
    tone: "ledger",
  },
  {
    quote:
      "The withdrawal flow is dead simple. I raise credits, request a payout once I clear the minimum, and it's in my account within a couple of days.",
    name: "Priya Chandrasekaran",
    role: "Creator — Fieldnote Instruments",
    tone: "brass",
  },
  {
    quote:
      "Reporting a suspicious campaign took two clicks and the admin team suspended it the same day. That kind of moderation is rare on platforms this size.",
    name: "Tomás Reyes",
    role: "Supporter",
    tone: "ember",
  },
];

const TONE_BG = { ember: "bg-ember", ledger: "bg-ledger", brass: "bg-brass" };

export default function Testimonials() {
  return (
    <section className="bg-paper-dim border-y border-ink/10 py-20">
      <div className="container-foundry">
        <p className="eyebrow mb-2 text-center">Word from the workshop floor</p>
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-center mb-10">What backers and builders say</h2>

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          slidesPerView={1}
          spaceBetween={20}
          breakpoints={{ 768: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } }}
          className="!pb-12"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <figure className="h-full bg-white/70 border border-ink/10 rounded-card p-6 flex flex-col">
                <Quote className="size-5 text-ember mb-4" />
                <blockquote className="text-sm text-ink/80 leading-relaxed flex-1">“{t.quote}”</blockquote>
                <figcaption className="flex items-center gap-3 mt-6 pt-5 border-t border-ink/8">
                  <span
                    className={`size-9 rounded-full ${TONE_BG[t.tone]} text-paper flex items-center justify-center text-xs font-semibold shrink-0`}
                  >
                    {initials(t.name)}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-ink">{t.name}</p>
                    <p className="text-xs text-ink/50">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
