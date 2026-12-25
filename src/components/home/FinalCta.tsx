import { ArrowUpRight } from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import { TextReveal } from "@/components/ui-fx/TextReveal";
import { contactHref } from "@/config/site";

import { ease, revealItem, revealViewport } from "./reveal";

const panel = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.9, ease, staggerChildren: 0.1, delayChildren: 0.2 } },
};

export function FinalCta() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="start" className="px-5 pb-24 sm:px-8 lg:pb-32">
        <motion.div
          variants={panel}
          initial="hidden"
          whileInView="show"
          viewport={revealViewport}
          className="relative isolate mx-auto flex max-w-6xl flex-col items-center overflow-hidden rounded-[2rem] border border-white/10 bg-black px-6 py-20 text-center sm:px-12 lg:py-28"
        >
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3">
            <div
              className="planet-breathe absolute -bottom-[70%] left-1/2 aspect-square w-[130%] rounded-full sm:w-[90%]"
              style={{
                background:
                  "radial-gradient(circle at 50% 0%, oklch(0.62 0.27 300) 0%, oklch(0.55 0.26 335) 14%, oklch(0.65 0.24 25) 26%, oklch(0.78 0.17 60) 33%, oklch(0.25 0.1 300) 46%, transparent 64%)",
                boxShadow: "0 -20px 100px -10px oklch(0.6 0.26 310 / 50%)",
              }}
            />
          </div>
          <motion.p variants={revealItem} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-brand-pink shadow-[0_0_10px_var(--brand-pink)]" />
            Siap mulai?
          </motion.p>
          <TextReveal as="h2" text="Mulai langkah besar bisnis Anda dari satu website" gradientFrom={6} className="mt-6 max-w-3xl text-balance text-3xl font-medium sm:text-5xl" />
          <motion.p variants={revealItem} className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            Punya ide? Ceritakan ke kami. Konsultasi awalnya gratis.
          </motion.p>
          {contactHref ? (
            <motion.a
              variants={revealItem}
              href={contactHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen group relative mt-9 inline-flex min-h-12 items-center gap-2 overflow-hidden rounded-full bg-white px-8 text-sm font-semibold text-black shadow-[0_0_44px_-6px_oklch(0.75_0.2_330/0.7)] ring-4 ring-white/15 transition-transform duration-300 hover:-translate-y-0.5 hover:scale-[1.03] focus-visible:outline-hidden focus-visible:ring-ring"
            >
              Konsultasi Dulu
              <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          ) : null}
        </motion.div>
      </section>
    </MotionConfig>
  );
}
