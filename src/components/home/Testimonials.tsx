import { useLanguage } from "@/components/site/LanguageProvider";
import { Pause, Play, Quote, UserRound } from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { revealSoft, revealViewport } from "./reveal";
import { SectionLine } from "./SectionLine";
import { SectionHeading } from "./SectionHeading";

// Sample placeholder content, not verified customer reviews.
const sampleName = "Sample Business Owner";
const samples = [
  {
    quote:
      "EasyCraft understands how important a professional online presence is for a growing business.",
    role: "Business Owner",
  },
  {
    quote:
      "The website concept feels modern, clean, and easy to navigate. Exactly the kind of experience I wanted.",
    role: "Entrepreneur",
  },
  {
    quote:
      "Having a clear digital identity makes it easier to introduce our business to potential customers.",
    role: "Small Business Owner",
  },
  {
    quote:
      "The overall design feels thoughtful and professional. Every section has a clear purpose.",
    role: "Startup Founder",
  },
  {
    quote:
      "A well-structured website can make a business look more credible and easier to discover.",
    role: "Business Owner",
  },
  {
    quote: "The experience is simple, modern, and focused on what customers actually need.",
    role: "Entrepreneur",
  },
  {
    quote: "A website gives customers one clear place to learn about what we offer.",
    role: "Retail Shop Owner",
  },
  {
    quote: "The layout works just as well on a phone as it does on a laptop.",
    role: "Cafe Owner",
  },
  {
    quote: "Clear pricing and a simple process make it easy to decide where to start.",
    role: "Freelancer",
  },
  {
    quote: "Being able to reach the team directly on WhatsApp keeps everything straightforward.",
    role: "Online Seller",
  },
  {
    quote: "The design feels premium without being complicated to use.",
    role: "Brand Owner",
  },
  {
    quote: "A focused page with one clear message helps visitors know what to do next.",
    role: "Marketing Lead",
  },
].map((sample, index) => ({ ...sample, number: String(index + 1).padStart(2, "0") }));

// Top row drifts left to right, bottom row right to left.
const rows = [
  { items: samples.slice(0, 6), reverse: true },
  { items: samples.slice(6), reverse: false },
];

type Sample = (typeof samples)[number];

function Card({ sample, hidden }: { sample: Sample; hidden: boolean }) {
  const { t } = useLanguage();
  return (
    <li
      aria-hidden={hidden || undefined}
      className={cn(
        "group/card relative mr-5 flex w-[18.5rem] shrink-0 flex-col overflow-hidden rounded-3xl border border-border bg-card/40 p-7 backdrop-blur-xl transition-[border-color,box-shadow] duration-500 hover:border-primary/50 hover:shadow-depth sm:w-[23rem] lg:mr-6",
        hidden && "motion-reduce:hidden",
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent opacity-50 transition-opacity duration-500 group-hover/card:opacity-100"
      />
      <div className="flex items-center justify-between">
        <Quote aria-hidden className="size-7 text-primary" strokeWidth={1.5} />
        <span className="rounded-full border border-border bg-accent px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
          {t("Sample")} {sample.number}
        </span>
      </div>
      <blockquote className="mt-6 flex-1 font-display text-lg font-medium leading-relaxed text-foreground">
        “{t(sample.quote)}”
      </blockquote>
      <div className="mt-8 flex items-center gap-4 border-t border-border pt-6">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-linear-to-br from-primary/20 to-brand-blue/20 text-muted-foreground transition-[color,border-color] duration-500 group-hover/card:border-primary/50 group-hover/card:text-primary">
          <UserRound aria-hidden className="size-5" strokeWidth={1.5} />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-foreground">{t(sampleName)}</p>
          <p className="text-sm text-muted-foreground">{t(sample.role)}</p>
        </div>
      </div>
    </li>
  );
}

export function Testimonials() {
  const { t } = useLanguage();
  const [paused, setPaused] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <section id="testimonials" className="relative isolate overflow-x-clip">
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-32 -z-10 h-80 w-[min(40rem,100%)] rounded-full bg-brand-blue/10 blur-3xl md:orb-drift-reverse"
        />
        <SectionLine />
        <div className="mx-auto max-w-6xl px-5 pt-24 sm:px-8 lg:pt-32">
          <SectionHeading
            label={t("Sample Testimonials")}
            dot="blue"
            text={t("We believe great digital experiences begin with understanding the people behind every business.")}
          >{t("Good Design Builds")}{" "}<span className="text-gradient-brand">{t("Better Connections.")}</span>
          </SectionHeading>

        </div>

        <motion.div
          variants={revealSoft}
          initial="hidden"
          whileInView="show"
          viewport={revealViewport}
          className="mt-14 space-y-5 lg:mt-16 lg:space-y-6"
        >
          {rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="group/row marquee-fade overflow-hidden py-1 motion-reduce:overflow-x-auto"
            >
              <ul
                className={cn(
                  "marquee-track flex w-max group-hover/row:marquee-paused group-focus-within/row:marquee-paused",
                  row.reverse && "marquee-reverse",
                  paused && "marquee-paused",
                )}
              >
                {[false, true].map((copy) =>
                  row.items.map((sample) => (
                    <Card key={`${copy}-${sample.number}`} sample={sample} hidden={copy} />
                  )),
                )}
              </ul>
            </div>
          ))}
        </motion.div>

        <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 lg:pb-32">
          <div className="mt-8 flex justify-center motion-reduce:hidden">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              aria-pressed={paused}
              aria-label={t(paused ? "Play testimonials" : "Pause testimonials")}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
              {t(paused ? "Play" : "Pause")}
            </Button>
          </div>

          <p className="mt-6 text-center text-sm text-subtle-foreground">{t("These are sample testimonials shown as placeholders, not reviews from real clients.")}</p>
        </div>
      </section>
    </MotionConfig>
  );
}
