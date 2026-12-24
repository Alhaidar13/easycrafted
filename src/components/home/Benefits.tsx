import { useLanguage } from "@/components/site/LanguageProvider";
import { MotionConfig, motion } from "motion/react";

import { cn } from "@/lib/utils";

import { revealGroup, revealItem, revealLeft, revealRight, revealViewport } from "./reveal";

const benefits = [
  {
    lead: "Build",
    highlight: "Trust",
    tone: "text-primary",
    description: "Give your business a professional image that makes a strong first impression.",
  },
  {
    lead: "Always",
    highlight: "Accessible",
    tone: "text-brand-blue",
    description: "Let customers discover your business online anytime.",
  },
  {
    lead: "Reach",
    highlight: "More People",
    tone: "text-primary",
    description:
      "Create another channel for potential customers to find your products and services.",
  },
  {
    lead: "One",
    highlight: "Digital Home",
    tone: "text-brand-blue",
    description:
      "Bring your brand information, products, and contact details together in one place.",
  },
];

export function Benefits() {
  const { t } = useLanguage();
  return (
    <MotionConfig reducedMotion="user">
      <section id="benefits" className="relative isolate overflow-x-clip">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 top-24 -z-10 size-96 rounded-full bg-primary/10 blur-3xl md:orb-drift"
        />
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.25fr] lg:gap-20 lg:py-32">
          <motion.div
            variants={revealGroup}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <motion.p
              variants={revealLeft}
              className="inline-flex items-center gap-2.5 rounded-full border border-border bg-accent px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground"
            >
              <span aria-hidden className="size-1.5 rounded-full bg-primary shadow-glow-strong" />{t("Why EasyCraft")}</motion.p>
            <motion.h2
              variants={revealLeft}
              className="mt-6 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
            >{t("Your Business Deserves a")}{" "}
              <span className="text-gradient-brand">{t("Stronger Digital Presence.")}</span>
            </motion.h2>
            <motion.div
              variants={revealLeft}
              aria-hidden
              className="mt-8 h-px w-24 bg-linear-to-r from-primary to-brand-blue"
            />
          </motion.div>

          <motion.ol
            variants={revealGroup}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="border-t border-border"
          >
            {benefits.map(({ lead, highlight, tone, description }, index) => (
              <motion.li
                key={highlight}
                variants={revealRight}
                className="group relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 border-b border-border py-8 sm:gap-x-10 sm:py-10"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-linear-to-r from-primary to-brand-blue transition-transform duration-700 ease-out group-hover:scale-x-100"
                />
                <span className="pt-2 font-display text-sm font-bold tracking-widest text-subtle-foreground transition-colors duration-300 group-hover:text-foreground">
                  0{index + 1}
                </span>
                <div className="transition-transform duration-500 ease-out motion-safe:group-hover:translate-x-1.5">
                  <h3 className="text-3xl font-extrabold sm:text-4xl">
                    {t(lead)} <span className={cn(tone)}>{t(highlight)}</span>
                  </h3>
                  <p className="mt-3 max-w-md text-base text-muted-foreground sm:text-lg">
                    {t(description)}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>
    </MotionConfig>
  );
}
