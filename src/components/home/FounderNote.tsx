import { useLanguage } from "@/components/site/LanguageProvider";
import { Quote } from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import { revealGroup, revealLeft, revealScale, revealViewport } from "./reveal";

const paragraphs = [
  "EasyCraft was built around a simple belief: every business deserves a digital presence that reflects its value.",
  "We combine thoughtful design, modern technology, and a user-focused approach to create websites that help businesses present themselves with confidence.",
  "Our goal is not just to build websites, but to create meaningful digital experiences that help businesses take their next step.",
];

export function FounderNote() {
  const { t } = useLanguage();
  return (
    <MotionConfig reducedMotion="user">
      <section id="about" className="relative isolate overflow-x-clip">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
          <motion.div
            variants={revealGroup}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20"
          >
            <div>
              <motion.p
                variants={revealLeft}
                className="inline-flex items-center gap-2.5 rounded-full border border-border bg-accent px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground"
              >
                <span aria-hidden className="size-1.5 rounded-full bg-primary shadow-glow" />{t("Behind EasyCraft")}</motion.p>
              <motion.h2
                variants={revealLeft}
                className="mt-6 max-w-2xl text-3xl font-extrabold sm:text-4xl lg:text-5xl"
              >{t("Good Websites Start With")}{" "}<span className="text-gradient-brand">{t("Understanding.")}</span>
              </motion.h2>
              <motion.div
                variants={revealLeft}
                className="mt-8 space-y-5 border-l border-primary/40 pl-6 text-base text-muted-foreground sm:text-lg"
              >
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{t(paragraph)}</p>
                ))}
              </motion.div>
              <motion.p
                variants={revealLeft}
                className="mt-8 pl-6 font-display text-lg font-semibold text-foreground"
              >{t("— The EasyCraft Team")}</motion.p>
            </div>

            <motion.aside
              variants={revealScale}
              className="relative isolate overflow-hidden rounded-3xl border border-border bg-card/55 p-7 backdrop-blur-xl sm:p-10"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 -z-10 size-72 rounded-full bg-primary/15 blur-3xl"
              />
              <Quote aria-hidden className="size-8 text-primary/80" strokeWidth={1.5} />
              <p className="mt-7 max-w-md font-display text-2xl font-semibold leading-snug tracking-tight text-foreground sm:text-3xl">{t("Every business deserves a digital presence that reflects its value.")}</p>
              <div className="mt-9 flex items-center gap-3 border-t border-border pt-5">
                <span aria-hidden className="h-px w-8 bg-linear-to-r from-primary to-brand-blue" />
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">{t("The EasyCraft belief")}</span>
              </div>
            </motion.aside>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
