import { useLanguage } from "@/components/site/LanguageProvider";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import { Button } from "@/components/ui/button";

const ease = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const headline = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};

const buttonStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const cta = {
  hidden: { opacity: 0, y: 18, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 220, damping: 22 },
  },
};

// Each headline line slides up from behind its own mask.
const line = {
  hidden: { opacity: 0, y: "105%" },
  show: { opacity: 1, y: "0%", transition: { duration: 1, ease } },
};

function Line({ children, className }: { children: string; className?: string }) {
  return (
    <span className="-mx-[0.05em] -mb-[0.14em] inline-block max-w-full overflow-hidden px-[0.05em] pb-[0.14em] align-bottom">
      <motion.span variants={line} className={className ?? "inline-block"}>
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const { t } = useLanguage();
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="home"
        className="relative isolate overflow-x-clip bg-linear-to-b from-transparent via-surface/35 to-transparent"
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="bg-grid-faint absolute inset-0 opacity-30" />
          <div className="hero-aurora absolute left-1/2 top-28 h-64 w-[min(64rem,120%)] -translate-x-1/2 rounded-full" />
          <div className="orb-drift absolute left-1/2 top-[-16rem] size-[42rem] -translate-x-1/2 rounded-full bg-primary/12 blur-3xl" />
          <div className="orb-drift-reverse absolute -left-40 top-[32%] size-[26rem] rounded-full bg-primary/10 blur-3xl" />
          <div className="orb-drift absolute -right-40 top-[28%] size-[26rem] rounded-full bg-brand-blue/12 blur-3xl" />
          <span className="float-slow absolute left-[12%] top-[43%] hidden size-2 rounded-full bg-primary/70 md:block" />
          <span className="float-slow absolute right-[13%] top-[34%] hidden size-3 rounded-full border border-brand-blue/50 md:block" />
        </div>

        <div className="mx-auto flex min-h-[38rem] max-w-6xl items-center justify-center px-5 pb-24 pt-36 sm:px-8 sm:pt-40 lg:min-h-[42rem] lg:pb-28 lg:pt-44">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex w-full flex-col items-center text-center"
          >
            <motion.p
              variants={item}
              className="inline-flex items-center gap-2.5 rounded-full border border-border bg-accent/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground backdrop-blur-sm"
            >
              <span aria-hidden className="size-1.5 rounded-full bg-primary shadow-glow" />{t("Your Digital Growth Partner")}</motion.p>

            <motion.h1
              variants={headline}
              className="mt-8 max-w-5xl font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.055em] sm:text-5xl md:text-6xl lg:text-7xl"
            >
              <span className="block">
                <Line>{t("Your Business")}</Line>
              </span>
              <span className="mt-1 block">
                <span className="block lg:inline">
                  <Line>{t("Deserves a")}</Line>{" "}
                </span>
                <Line className="text-gradient-brand text-gradient-animated inline-block">{t("Better Website.")}</Line>
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground sm:mt-8 sm:text-lg"
            >{t("Turn your business into a digital experience. EasyCraft helps UMKM build beautiful, professional, and high-converting websites without the hassle.")}</motion.p>

            <motion.div
              variants={buttonStagger}
              className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
            >
              <motion.div variants={cta} className="w-full sm:w-auto">
                <Button asChild size="lg" className="group w-full sm:w-auto">
                  <Link to="/" hash="contact">{t("Start Your Project")}<ArrowRight
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </Button>
              </motion.div>
              <motion.div variants={cta} className="w-full sm:w-auto">
                <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
                  <Link to="/" hash="portfolio">{t("Explore Our Work")}</Link>
                </Button>
              </motion.div>
            </motion.div>

            <motion.p
              variants={item}
              className="mt-8 flex items-center gap-3 text-sm text-subtle-foreground"
            >
              <span aria-hidden className="h-px w-8 bg-linear-to-r from-transparent to-border" />{t("Built for growing businesses across Indonesia.")}{" "}<span aria-hidden className="h-px w-8 bg-linear-to-l from-transparent to-border" />
            </motion.p>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
