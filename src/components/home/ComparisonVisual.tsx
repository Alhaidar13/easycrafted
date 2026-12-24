import { useLanguage } from "@/components/site/LanguageProvider";
import { ArrowRight, Check, MapPin, ShoppingBag, UtensilsCrossed, X } from "lucide-react";
import { motion } from "motion/react";

import { revealGroup, revealLeft, revealPop, revealRight, revealViewport } from "./reveal";

const beforePoints = [
  "Looks like every other profile",
  "Details buried in posts and chats",
  "Hard to find outside the app",
];

const afterPoints = [
  "A look that is unmistakably yours",
  "Menu, prices and location in one place",
  "Open to every customer, 24/7",
];

const siteFeatures = [
  { icon: UtensilsCrossed, label: "Menu" },
  { icon: ShoppingBag, label: "Order" },
  { icon: MapPin, label: "Find us" },
];

// Sample social media profile: deliberately plain and colorless.
function SocialProfileMock() {
  const { t } = useLanguage();
  return (
    <div
      aria-hidden
      className="mx-auto w-full max-w-[15rem] select-none rounded-[2rem] border border-border bg-surface p-2.5"
    >
      <div className="rounded-[1.5rem] border border-border bg-background px-4 pb-4 pt-3">
        <div className="mx-auto h-1 w-12 rounded-full bg-foreground/15" />
        <p className="mt-3 text-center text-[0.6875rem] font-medium text-subtle-foreground">{t("kopisenja_")}</p>
        <div className="mt-3 flex items-center gap-4">
          <span className="size-12 shrink-0 rounded-full bg-foreground/15" />
          <div className="grid flex-1 grid-cols-3 gap-2">
            {["Posts", "Followers", "Following"].map((label) => (
              <div key={label} className="flex flex-col items-center gap-1.5">
                <span className="h-2 w-6 rounded-full bg-foreground/20" />
                <span className="text-[0.5rem] text-subtle-foreground">{t(label)}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 space-y-1.5">
          <span className="block h-1.5 w-9/12 rounded-full bg-foreground/15" />
          <span className="block h-1.5 w-11/12 rounded-full bg-foreground/10" />
          <span className="block text-[0.5625rem] text-subtle-foreground">{t("DM to order")}</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-1.5">
          <span className="h-6 rounded-md bg-foreground/10" />
          <span className="h-6 rounded-md bg-foreground/10" />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1">
          {Array.from({ length: 9 }, (_, index) => (
            <span
              key={index}
              className={
                index % 2 === 0 ? "aspect-square bg-foreground/10" : "aspect-square bg-foreground/5"
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Sample branded website inside a browser window.
function BrandedSiteMock() {
  const { t } = useLanguage();
  return (
    <div aria-hidden className="relative select-none">
      <div className="pointer-events-none absolute -inset-6 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-glow-strong">
        <div className="flex items-center gap-3 border-b border-border bg-surface px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="size-2 rounded-full bg-foreground/20" />
            <span className="size-2 rounded-full bg-foreground/20" />
            <span className="size-2 rounded-full bg-foreground/20" />
          </div>
          <div className="flex h-6 min-w-0 flex-1 items-center justify-center rounded-full border border-border bg-background/60 px-3 text-[0.625rem] text-subtle-foreground">
            <span className="truncate">{t("kopisenja.id")}</span>
          </div>
          <span className="w-8" />
        </div>
        <div className="bg-background p-4 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="font-display text-sm font-bold tracking-tight text-foreground">{t("Kopi Senja")}</span>
            <div className="hidden items-center gap-4 text-[0.6875rem] text-subtle-foreground sm:flex">
              <span>{t("Menu")}</span>
              <span>{t("Story")}</span>
              <span>{t("Locations")}</span>
            </div>
            <span className="rounded-full bg-gradient-primary px-3 py-1 text-[0.6875rem] font-semibold text-primary-foreground">{t("Order")}</span>
          </div>

          <div className="relative mt-5 overflow-hidden rounded-xl border border-border bg-linear-to-br from-primary/40 via-primary-deep/30 to-brand-blue/40 p-5 sm:p-6">
            <div className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-brand-blue/40 blur-2xl" />
            <p className="relative text-[0.625rem] font-medium uppercase tracking-[0.2em] text-foreground/80">{t("Open daily · Bandung")}</p>
            <p className="relative mt-2 max-w-[14rem] font-display text-lg font-bold leading-tight tracking-tight text-foreground sm:text-2xl">{t("Coffee worth slowing down for.")}</p>
            <div className="relative mt-4 flex gap-2">
              <span className="rounded-full bg-foreground px-3.5 py-1.5 text-[0.6875rem] font-semibold text-background">{t("See the menu")}</span>
              <span className="rounded-full border border-foreground/30 px-3.5 py-1.5 text-[0.6875rem] font-semibold text-foreground">{t("Visit us")}</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
            {siteFeatures.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex min-w-0 flex-col gap-2 rounded-xl border border-border bg-card/60 p-2.5 sm:p-3"
              >
                <span className="flex size-7 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <Icon className="size-3.5" strokeWidth={1.75} />
                </span>
                <p className="truncate text-[0.6875rem] font-medium text-muted-foreground">
                  {t(label)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ComparisonVisual() {
  const { t } = useLanguage();
  return (
    <motion.div
      variants={revealGroup}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
      className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,0.8fr)_auto_minmax(0,1.25fr)] lg:gap-8"
    >
      <motion.article
        variants={revealLeft}
        className="flex flex-col rounded-3xl border border-border bg-card/30 p-6 backdrop-blur-xl sm:p-8"
      >
        <p className="inline-flex w-fit items-center rounded-full border border-border px-3 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-subtle-foreground">{t("Before")}</p>
        <h4 className="mt-4 text-lg font-bold text-muted-foreground">{t("Generic social media presence")}</h4>
        <div className="my-8 flex flex-1 items-center opacity-80">
          <SocialProfileMock />
        </div>
        <ul className="space-y-2.5">
          {beforePoints.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm text-subtle-foreground">
              <X aria-hidden className="mt-1 size-3.5 shrink-0" strokeWidth={1.75} />
              {t(point)}
            </li>
          ))}
        </ul>
      </motion.article>

      <motion.div variants={revealPop} aria-hidden className="flex items-center justify-center">
        <span className="flex size-12 items-center justify-center rounded-full border border-border bg-card/60 text-primary shadow-glow backdrop-blur-xl">
          <ArrowRight className="size-5 rotate-90 lg:rotate-0" strokeWidth={1.75} />
        </span>
      </motion.div>

      <motion.article
        variants={revealRight}
        className="relative flex flex-col rounded-3xl border border-primary/30 bg-card/50 p-6 backdrop-blur-xl sm:p-8"
      >
        <p className="inline-flex w-fit items-center rounded-full bg-gradient-primary px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-primary-foreground">{t("After")}</p>
        <h4 className="mt-4 text-lg font-bold text-foreground">{t("Professional branded website")}</h4>
        <div className="my-8 flex-1">
          <BrandedSiteMock />
        </div>
        <ul className="grid gap-2.5 sm:grid-cols-3 sm:gap-4">
          {afterPoints.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm text-muted-foreground">
              <Check aria-hidden className="mt-1 size-3.5 shrink-0 text-primary" strokeWidth={2} />
              {t(point)}
            </li>
          ))}
        </ul>
      </motion.article>
    </motion.div>
  );
}
