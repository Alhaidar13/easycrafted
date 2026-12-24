import { useLanguage } from "@/components/site/LanguageProvider";
import { MotionConfig, motion } from "motion/react";


import { ContactForm } from "./ContactForm";
import { ease, revealHeading, revealItem, revealLabel, revealViewport } from "./reveal";

// The whole panel settles in, then its contents follow.
const panel = {
  hidden: { opacity: 0, scale: 0.95 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease, staggerChildren: 0.1, delayChildren: 0.25 },
  },
};

export function FinalCta() {
  const { t } = useLanguage();
  return (
    <MotionConfig reducedMotion="user">
      <section id="start" className="px-5 py-16 sm:px-8 lg:py-24">
        <motion.div
          variants={panel}
          initial="hidden"
          whileInView="show"
          viewport={revealViewport}
          className="relative isolate mx-auto flex max-w-6xl flex-col items-center overflow-hidden rounded-4xl border border-border bg-surface px-6 py-20 text-center shadow-glow sm:px-12 lg:py-28"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -top-32 -z-10 size-96 rounded-full bg-primary/35 blur-3xl md:orb-drift"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-40 -right-20 -z-10 size-[28rem] rounded-full bg-brand-blue/35 blur-3xl md:orb-drift-reverse"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/5"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/5"
          />

          <motion.p
            variants={revealLabel}
            className="inline-flex items-center gap-2.5 rounded-full border border-border bg-accent px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground"
          >
            <span aria-hidden className="size-1.5 rounded-full bg-primary shadow-glow-strong" />{t("Let's Build Something")}</motion.p>
          <motion.h2
            variants={revealHeading}
            className="mt-7 max-w-3xl text-4xl font-extrabold sm:text-5xl lg:text-6xl"
          >{t("Your Next Big Step Starts With")}{" "}<span className="text-gradient-brand">{t("a Website.")}</span>
          </motion.h2>
          <motion.p
            variants={revealItem}
            className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg"
          >{t("Have an idea for your business? Let's turn it into a digital experience that makes an impression.")}</motion.p>
          <motion.div variants={revealItem} className="mt-10 w-full max-w-xl">
            <ContactForm />
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
