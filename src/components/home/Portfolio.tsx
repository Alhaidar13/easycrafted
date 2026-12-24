import { useLanguage } from "@/components/site/LanguageProvider";
import { ArrowUpRight } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { useState } from "react";
import type { ComponentType } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

import {
  DineEaseMockup,
  EasyFitMockup,
  FruvellaMockup,
  LegalCraftMockup,
  NoueMockup,
  VelloraeMockup,
} from "./PortfolioMockups";
import { cardHover, revealGroup, revealRise, revealViewport } from "./reveal";
import { SectionLine } from "./SectionLine";
import { SectionHeading } from "./SectionHeading";
import { trackSpotlight } from "./spotlight";

type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  Mockup: ComponentType<{ className?: string }>;
  wash: string;
};

// Design concepts, not paid client projects: no live URLs exist, so
// "View Project" opens a larger preview instead of linking anywhere.
const projects: Project[] = [
  {
    number: "01",
    name: "NOUÉ",
    category: "Fashion & Lifestyle",
    description: "A contemporary fashion e-commerce concept with a clean editorial aesthetic.",
    Mockup: NoueMockup,
    wash: "from-primary/20 via-transparent to-brand-blue/15",
  },
  {
    number: "02",
    name: "Fruvella",
    category: "Food & Beverage",
    description:
      "A fresh fruit and juice e-commerce concept with vibrant visuals and a delightful mobile shopping experience.",
    Mockup: FruvellaMockup,
    wash: "from-brand-blue/20 via-transparent to-transparent",
  },
  {
    number: "03",
    name: "DineEase",
    category: "Restaurant & Dining",
    description:
      "A modern restaurant digital experience designed to make discovering menus and dining information easier.",
    Mockup: DineEaseMockup,
    wash: "from-transparent via-transparent to-primary/20",
  },
  {
    number: "04",
    name: "VELLORAE",
    category: "Beauty & Fragrance",
    description:
      "A premium perfume e-commerce concept featuring elegant product presentation and a refined shopping experience.",
    Mockup: VelloraeMockup,
    wash: "from-primary/20 via-transparent to-transparent",
  },
  {
    number: "05",
    name: "LegalCraft",
    category: "Professional Services",
    description:
      "A modern professional service website concept with a structured layout and clear information hierarchy.",
    Mockup: LegalCraftMockup,
    wash: "from-brand-blue/20 via-transparent to-primary/15",
  },
  {
    number: "06",
    name: "EasyFit",
    category: "Fitness & Wellness",
    description:
      "A modern fitness website concept designed to introduce training programs, services, and membership information.",
    Mockup: EasyFitMockup,
    wash: "from-transparent via-transparent to-brand-blue/20",
  },
];

const card = {
  ...revealRise,
  hover: { ...cardHover, y: -8 },
};

const cardGlow = {
  hidden: { opacity: 0 },
  show: { opacity: 0 },
  hover: { opacity: 1, transition: { duration: 0.35 } },
};

export function Portfolio() {
  const { t } = useLanguage();
  const [active, setActive] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <section id="portfolio" className="relative isolate overflow-x-clip">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-40 -z-10 h-96 w-[min(60rem,100%)] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl md:orb-drift"
        />
        <SectionLine />
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
          <SectionHeading
            label={t("Selected Work")}
            text={t("A collection of website concepts crafted to bring different brands and business ideas to life.")}
          >{t("Creative Work.")}{" "}<span className="text-gradient-brand">{t("Thoughtful Digital Concepts.")}</span>
          </SectionHeading>

          <motion.ul
            variants={revealGroup}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6"
          >
            {projects.map((project) => {
              const { number, name, category, description, Mockup, wash } = project;
              return (
                <motion.li
                  key={name}
                  variants={card}
                  whileHover="hover"
                  onPointerMove={trackSpotlight}
                  className="group/card relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card/40 p-5 backdrop-blur-xl transition-[border-color,box-shadow] duration-500 hover:border-primary/50 hover:shadow-glow-strong sm:p-6"
                >
                  <div
                    aria-hidden
                    className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
                  />
                  <motion.div
                    aria-hidden
                    variants={cardGlow}
                    className={cn("pointer-events-none absolute inset-0 bg-linear-to-br", wash)}
                  />
                  <div className="relative">
                    <Mockup />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 flex items-end overflow-hidden rounded-2xl bg-linear-to-t from-background/85 via-background/10 to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
                    >
                      <div>
                        <p className="translate-y-2 text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-primary opacity-0 transition-[translate,opacity] duration-500 ease-out group-hover/card:translate-y-0 group-hover/card:opacity-100 motion-reduce:translate-y-0">
                          {t(category)}
                        </p>
                        <p className="translate-y-2 font-display text-lg font-bold text-foreground opacity-0 transition-[translate,opacity] delay-75 duration-500 ease-out group-hover/card:translate-y-0 group-hover/card:opacity-100 motion-reduce:translate-y-0">
                          {name}
                        </p>
                        <span className="mt-2 block h-px w-12 origin-left scale-x-0 bg-linear-to-r from-primary to-brand-blue transition-transform delay-150 duration-700 ease-out group-hover/card:scale-x-100" />
                      </div>
                    </div>
                  </div>
                  <div className="relative mt-6 flex flex-1 flex-col items-start">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-display text-sm font-bold tracking-widest text-primary transition-transform duration-300 ease-out motion-safe:group-hover/card:-translate-y-0.5">
                        {number}
                      </span>
                      <span className="rounded-full border border-border bg-accent px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                        {t(category)}
                      </span>
                      <span className="text-xs font-medium uppercase tracking-[0.15em] text-subtle-foreground">{t("Concept")}</span>
                    </div>
                    <h3 className="mt-4 text-2xl font-bold transition-colors duration-300 group-hover/card:text-primary">
                      {name}
                    </h3>
                    <p className="mt-3 flex-1 text-sm text-muted-foreground">{t(description)}</p>
                    <button
                      type="button"
                      aria-label={`${t("View Project")}: ${name}`}
                      onClick={() => {
                        setActive(project);
                        setOpen(true);
                      }}
                      className="group/view mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-accent px-5 py-2.5 text-sm font-semibold text-foreground transition-[translate,scale,color,border-color,box-shadow] duration-300 ease-out hover:border-primary/60 hover:text-primary hover:shadow-glow motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >{t("View Project")}<ArrowUpRight
                        aria-hidden
                        className="size-4 transition-transform duration-300 group-hover/view:-translate-y-0.5 group-hover/view:translate-x-0.5"
                        strokeWidth={1.75}
                      />
                    </button>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </section>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-card p-5 sm:max-w-3xl sm:p-7">
          {active ? (
            <>
              <DialogHeader>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
                  {active.number} · {t(active.category)}
                </p>
                <DialogTitle className="font-display text-2xl font-bold sm:text-3xl">
                  {active.name}
                </DialogTitle>
                <DialogDescription className="text-sm sm:text-base">
                  {t(active.description)}
                </DialogDescription>
              </DialogHeader>
              <active.Mockup />
              <p className="text-sm text-subtle-foreground">{t("This is a design concept by EasyCraft. A live version isn't available yet.")}</p>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </MotionConfig>
  );
}
