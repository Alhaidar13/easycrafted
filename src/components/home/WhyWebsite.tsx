import { useLanguage } from "@/components/site/LanguageProvider";
import { PenTool, SearchX, ShieldAlert, Smartphone, Store, TrendingDown } from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import { ComparisonVisual } from "./ComparisonVisual";
import {
  cardHover,
  revealGroup,
  revealHeading,
  revealItem,
  revealLabel,
  revealPop,
  revealViewport,
} from "./reveal";

const problems = [
  {
    icon: SearchX,
    title: "Limited Online Presence",
    description: "Your business is difficult to discover beyond social media.",
  },
  {
    icon: ShieldAlert,
    title: "Lost Customer Trust",
    description:
      "Potential customers may hesitate when they cannot find professional information about your business.",
  },
  {
    icon: TrendingDown,
    title: "Missed Opportunities",
    description:
      "Without a proper website, you may miss opportunities to attract and convert new customers.",
  },
];

const proofPoints = [
  { icon: Store, label: "Designed for UMKM" },
  { icon: Smartphone, label: "Mobile-First Experience" },
  { icon: PenTool, label: "Custom Website Design" },
];

const problemCard = {
  ...revealItem,
  hover: cardHover,
};

const cardGlow = {
  hidden: { opacity: 0 },
  show: { opacity: 0 },
  hover: { opacity: 1, transition: { duration: 0.35 } },
};

const label =
  "inline-flex items-center gap-2.5 rounded-full border border-border bg-accent px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground";

export function WhyWebsite() {
  const { t } = useLanguage();
  return (
    <MotionConfig reducedMotion="user">
      <section id="why" className="relative isolate overflow-x-clip">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-24 -z-10 h-80 w-[min(56rem,100%)] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl md:orb-drift"
        />

        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
          <motion.div
            variants={revealGroup}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="mx-auto flex max-w-2xl flex-col items-center text-center"
          >
            <motion.p variants={revealLabel} className={label}>
              <span aria-hidden className="size-1.5 rounded-full bg-primary shadow-glow-strong" />{t("The Digital Challenge")}</motion.p>
            <motion.h2
              variants={revealHeading}
              className="mt-6 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
            >{t("Still Growing Your Business")}{" "}
              <span className="text-gradient-brand">{t("Without a Website?")}</span>
            </motion.h2>
            <motion.p
              variants={revealItem}
              className="mt-5 text-base text-muted-foreground sm:text-lg"
            >{t("Social media is a great start, but your business deserves a digital home that works for you 24/7.")}</motion.p>
          </motion.div>

          <motion.ul
            variants={revealGroup}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6"
          >
            {problems.map(({ icon: Icon, title, description }) => (
              <motion.li
                key={title}
                variants={problemCard}
                whileHover="hover"
                className="group relative overflow-hidden rounded-3xl border border-border bg-card/40 p-7 backdrop-blur-xl transition-[border-color,box-shadow] duration-500 hover:border-primary/40 hover:shadow-depth last:sm:col-span-2 last:lg:col-span-1"
              >
                <motion.div
                  aria-hidden
                  variants={cardGlow}
                  className="pointer-events-none absolute inset-0 bg-linear-to-br from-primary/15 via-transparent to-brand-blue/15"
                />
                <motion.div
                  aria-hidden
                  variants={cardGlow}
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-primary to-transparent"
                />
                <div className="relative">
                  <span className="flex size-12 items-center justify-center rounded-2xl border border-border bg-linear-to-br from-primary/20 to-brand-blue/20 text-primary transition-[scale,rotate,border-color,box-shadow] duration-500 ease-out group-hover:border-primary/50 group-hover:shadow-glow motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110">
                    <Icon aria-hidden className="size-5" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-6 text-xl font-bold">{t(title)}</h3>
                  <p className="mt-3 text-sm text-muted-foreground sm:text-base">{t(description)}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            variants={revealGroup}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="mx-auto mt-28 flex max-w-2xl flex-col items-center text-center lg:mt-36"
          >
            <motion.p variants={revealLabel} className={label}>
              <span
                aria-hidden
                className="size-1.5 rounded-full bg-brand-blue shadow-glow-strong"
              />{t("The EasyCraft Solution")}</motion.p>
            <motion.h3
              variants={revealHeading}
              className="mt-6 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
            >{t("Your Business.")}{" "}<span className="text-gradient-brand">{t("Your Digital Identity.")}</span>
            </motion.h3>
            <motion.p
              variants={revealItem}
              className="mt-5 text-base text-muted-foreground sm:text-lg"
            >{t("EasyCraft transforms your business into a professional online experience through carefully designed websites.")}</motion.p>
          </motion.div>

          <div className="mt-14 lg:mt-16">
            <ComparisonVisual />
          </div>
        </div>

        <div className="relative border-y border-border bg-surface/70">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px max-w-3xl bg-linear-to-r from-transparent via-primary/60 to-transparent"
          />
          <motion.ul
            variants={revealGroup}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="mx-auto grid max-w-6xl divide-y divide-border px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0"
          >
            {proofPoints.map(({ icon: Icon, label: text }) => (
              <motion.li
                key={text}
                variants={revealPop}
                className="group flex items-center justify-start gap-4 py-7 md:justify-center md:flex-col md:gap-5 md:px-6 md:py-12 md:text-center lg:flex-row lg:text-left"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-border bg-card/60 text-primary shadow-glow transition-[scale,box-shadow] duration-500 ease-out group-hover:shadow-glow-strong motion-safe:group-hover:scale-110">
                  <Icon aria-hidden className="size-5" strokeWidth={1.5} />
                </span>
                <p className="font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">
                  {t(text)}
                </p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
    </MotionConfig>
  );
}
