import { useLanguage } from "@/components/site/LanguageProvider";
import { CheckCheck, ChevronRight, MessageCircle } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { cardHover, revealGroup, revealLeft, revealRight, revealViewport } from "./reveal";
import { SectionHeading } from "./SectionHeading";

// Desktop, tablet and phone outlines showing the same layout.
function DevicesVisual() {
  const screen = "rounded-lg border border-border bg-background/70 p-2";
  const lines = (
    <>
      <span className="block h-1.5 w-8/12 rounded-full bg-foreground/35" />
      <span className="mt-1.5 block h-1.5 w-11/12 rounded-full bg-foreground/10" />
      <span className="mt-2 block h-3 w-6/12 rounded-full bg-gradient-primary" />
    </>
  );
  return (
    <div aria-hidden className="flex h-full select-none items-end justify-center gap-3">
      <div className={cn(screen, "h-28 w-44 sm:w-52")}>
        {lines}
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          <span className="h-7 rounded-md bg-primary/20" />
          <span className="h-7 rounded-md bg-brand-blue/20" />
          <span className="h-7 rounded-md bg-primary/20" />
        </div>
      </div>
      <div className={cn(screen, "h-24 w-20")}>{lines}</div>
      <div className={cn(screen, "h-20 w-11 rounded-xl")}>
        <span className="block h-1.5 w-full rounded-full bg-foreground/35" />
        <span className="mt-1.5 block h-1.5 w-8/12 rounded-full bg-foreground/10" />
        <span className="mt-2 block h-3 w-full rounded-full bg-gradient-primary" />
      </div>
    </div>
  );
}

// Type sample and color swatches.
function IdentityVisual() {
  const { t } = useLanguage();
  return (
    <div aria-hidden className="flex h-full select-none items-center justify-between gap-6">
      <span className="text-gradient-brand font-display text-7xl font-extrabold leading-none tracking-tight">{t("Aa")}</span>
      <div className="flex -space-x-3">
        <span className="size-12 rounded-full border border-border bg-primary" />
        <span className="size-12 rounded-full border border-border bg-primary-deep" />
        <span className="size-12 rounded-full border border-border bg-brand-blue" />
        <span className="size-12 rounded-full border border-border bg-foreground" />
      </div>
    </div>
  );
}

// A breadcrumb trail and a simple menu.
function NavigationVisual() {
  const { t } = useLanguage();
  const crumbs = ["Home", "Menu", "Coffee"];
  return (
    <div aria-hidden className="flex h-full select-none flex-col justify-center gap-4">
      <div className="flex flex-wrap items-center gap-1.5 text-[0.6875rem] font-medium">
        {crumbs.map((crumb, index) => (
          <span key={crumb} className="flex items-center gap-1.5">
            <span
              className={cn(
                "rounded-full border px-3 py-1",
                index === crumbs.length - 1
                  ? "border-primary/50 bg-primary/15 text-foreground"
                  : "border-border text-subtle-foreground",
              )}
            >
              {t(crumb)}
            </span>
            {index < crumbs.length - 1 ? (
              <ChevronRight className="size-3 text-subtle-foreground" />
            ) : null}
          </span>
        ))}
      </div>
      <div className="space-y-2">
        <span className="block h-2 w-9/12 rounded-full bg-foreground/25" />
        <span className="block h-2 w-full rounded-full bg-foreground/10" />
        <span className="block h-2 w-7/12 rounded-full bg-foreground/10" />
      </div>
    </div>
  );
}

// A short chat between a customer and the business.
function ChatVisual() {
  const { t } = useLanguage();
  return (
    <div aria-hidden className="flex h-full select-none flex-col justify-center gap-2.5 text-xs">
      <p className="w-fit max-w-[80%] rounded-2xl rounded-bl-sm border border-border bg-background/70 px-4 py-2.5 text-muted-foreground">{t("Hi! Are you open today?")}</p>
      <p className="ml-auto flex w-fit max-w-[80%] items-end gap-2 rounded-2xl rounded-br-sm bg-linear-to-r from-primary to-brand-blue px-4 py-2.5 font-medium text-primary-foreground">{t("Yes, until 9 PM. See you soon!")}<CheckCheck className="size-3.5 shrink-0" />
      </p>
      <p className="flex w-fit items-center gap-2 rounded-full border border-border px-3 py-1.5 text-[0.6875rem] text-subtle-foreground">
        <MessageCircle className="size-3.5 text-primary" strokeWidth={1.75} />{t("Chat on WhatsApp")}</p>
    </div>
  );
}

const features: { title: string; description: string; visual: ReactNode; span: string }[] = [
  {
    title: "Responsive by Design",
    description: "Looks and works beautifully across desktop, tablet, and mobile devices.",
    visual: <DevicesVisual />,
    span: "lg:col-span-3",
  },
  {
    title: "Modern Visual Identity",
    description:
      "A consistent design language that makes your brand look professional and memorable.",
    visual: <IdentityVisual />,
    span: "lg:col-span-2",
  },
  {
    title: "Easy to Navigate",
    description:
      "Intuitive layouts that help visitors find the information they need without confusion.",
    visual: <NavigationVisual />,
    span: "lg:col-span-2",
  },
  {
    title: "WhatsApp Integration",
    description: "Make it easier for potential customers to contact your business directly.",
    visual: <ChatVisual />,
    span: "lg:col-span-3",
  },
];

// Cards alternate sides so the grid assembles from both edges.
const cardFromLeft = { ...revealLeft, hover: cardHover };
const cardFromRight = { ...revealRight, hover: cardHover };

const cardLine = {
  hidden: { opacity: 0 },
  show: { opacity: 0 },
  hover: { opacity: 1, transition: { duration: 0.35 } },
};

export function Features() {
  const { t } = useLanguage();
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="features"
        className="relative isolate overflow-x-clip border-y border-border bg-surface/50"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute left-0 top-40 -z-10 h-80 w-[min(40rem,100%)] rounded-full bg-primary/10 blur-3xl md:orb-drift"
        />
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
          <SectionHeading
            label={t("Built With Purpose")}
            dot="blue"
            text={t("Every detail is designed to create a better experience for your business and your customers.")}
          >{t("More Than")}{" "}<span className="text-gradient-brand">{t("Just a Website.")}</span>
          </SectionHeading>

          <motion.ul
            variants={revealGroup}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-5 lg:gap-6"
          >
            {features.map(({ title, description, visual, span }, index) => (
              <motion.li
                key={title}
                variants={index % 2 === 0 ? cardFromLeft : cardFromRight}
                whileHover="hover"
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card/40 backdrop-blur-xl transition-[border-color,box-shadow] duration-500 hover:border-primary/40 hover:shadow-depth",
                  span,
                )}
              >
                <motion.div
                  aria-hidden
                  variants={cardLine}
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-primary to-transparent"
                />
                <div className="h-48 border-b border-border bg-linear-to-br from-primary/10 via-transparent to-brand-blue/10 px-6 py-6 sm:px-8">
                  <div className="h-full transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]">
                    {visual}
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="text-xl font-bold sm:text-2xl">{t(title)}</h3>
                  <p className="mt-3 text-sm text-muted-foreground sm:text-base">{t(description)}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
    </MotionConfig>
  );
}
