import { useLanguage } from "@/components/site/LanguageProvider";
import {
  Building2,
  Check,
  Coffee,
  Lock,
  MousePointerClick,
  Plus,
  Search,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
} from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { cardHover, revealGroup, revealRise, revealViewport } from "./reveal";
import { SectionLine } from "./SectionLine";
import { SectionHeading } from "./SectionHeading";

const frame =
  "relative h-64 select-none overflow-hidden rounded-2xl border border-border bg-background/80 text-left";

// Browser chrome shared by the three previews.
function Chrome({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-border bg-card/70 px-3 py-2">
      <div className="flex gap-1">
        <span className="size-1.5 rounded-full bg-foreground/25" />
        <span className="size-1.5 rounded-full bg-foreground/25" />
        <span className="size-1.5 rounded-full bg-foreground/25" />
      </div>
      <span className="flex min-w-0 flex-1 items-center gap-1 rounded-full bg-background/80 px-2 py-0.5 text-[0.5625rem] text-muted-foreground">
        <Lock className="size-2 shrink-0" strokeWidth={2} />
        <span className="truncate">{url}</span>
      </span>
    </div>
  );
}

// Company profile site: navigation, headline, key figures and a team panel.
function BusinessVisual() {
  const { t } = useLanguage();
  return (
    <div aria-hidden className={frame}>
      <Chrome url="arkatama.co.id" />
      <div className="p-3.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[0.625rem] font-bold tracking-wide text-foreground">
            <span className="size-3 rounded-sm bg-gradient-primary" />
            ARKATAMA
          </span>
          <div className="flex items-center gap-2.5 text-[0.5rem] text-muted-foreground">
            <span>{t("About")}</span>
            <span>{t("Services")}</span>
            <span>{t("Work")}</span>
            <span className="rounded-full bg-primary px-2 py-0.5 font-semibold text-primary-foreground">
              {t("Contact")}
            </span>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-[1.25fr_1fr] gap-3">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1 rounded-full border border-border px-1.5 py-0.5 text-[0.4375rem] uppercase tracking-wider text-muted-foreground">
              <span className="size-1 rounded-full bg-primary" />
              {t("Trusted local partner")}
            </span>
            <p className="mt-1.5 font-display text-sm font-bold leading-tight text-foreground">
              {t("Solutions that")} <span className="text-gradient-brand">{t("grow with you.")}</span>
            </p>
            <span className="mt-2 inline-block rounded-full bg-gradient-primary px-2.5 py-1 text-[0.5rem] font-semibold text-primary-foreground">
              {t("Free consultation")}
            </span>
          </div>
          <div className="relative overflow-hidden rounded-xl border border-border bg-linear-to-br from-primary/45 via-primary-deep/25 to-brand-blue/30">
            <Building2 className="absolute bottom-2 right-2 size-9 text-foreground/70" strokeWidth={1.25} />
            <span className="absolute left-2 top-2 flex -space-x-1">
              <span className="size-3 rounded-full border border-background bg-primary" />
              <span className="size-3 rounded-full border border-background bg-brand-blue" />
              <span className="size-3 rounded-full border border-background bg-foreground/60" />
            </span>
          </div>
        </div>
        <div className="mt-3.5 grid grid-cols-3 divide-x divide-border rounded-xl border border-border bg-card/60 py-1.5 text-center">
          {[
            ["120+", "Clients"],
            ["8", "Years"],
            ["4.9", "Rating"],
          ].map(([value, label]) => (
            <div key={label}>
              <p className="font-display text-[0.6875rem] font-bold text-foreground">{value}</p>
              <p className="text-[0.4375rem] uppercase tracking-wider text-muted-foreground">{t(label ?? "")}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute -bottom-10 -left-8 size-28 rounded-full bg-primary/20 blur-2xl" />
    </div>
  );
}

const products = [
  { name: "Linen Shirt", price: "Rp189.000", tone: "from-brand-blue/50 to-primary/25", icon: Shirt },
  { name: "Canvas Tote", price: "Rp129.000", tone: "from-primary/50 to-brand-blue/20", icon: ShoppingBag },
  { name: "Ceramic Mug", price: "Rp79.000", tone: "from-brand-blue/35 to-primary-deep/40", icon: Coffee },
];

// Online store: search, product cards with prices and a cart bar.
function StoreVisual() {
  const { t } = useLanguage();
  return (
    <div aria-hidden className={frame}>
      <Chrome url="tokolokal.id/shop" />
      <div className="p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-[0.6875rem] font-bold text-foreground">{t("New Arrivals")}</span>
          <span className="flex items-center gap-1 rounded-full border border-border bg-card/60 px-2 py-0.5 text-[0.5rem] text-muted-foreground">
            <Search className="size-2" strokeWidth={2} />
            {t("Search products")}
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {products.map(({ name, price, tone, icon: Icon }) => (
            <div key={name} className="min-w-0 rounded-xl border border-border bg-card/60 p-1.5">
              <div className={cn("flex h-12 items-center justify-center rounded-lg bg-linear-to-br", tone)}>
                <Icon className="size-5 text-foreground/80" strokeWidth={1.25} />
              </div>
              <p className="mt-1.5 truncate text-[0.5rem] font-medium text-foreground">{t(name)}</p>
              <div className="mt-0.5 flex items-center justify-between gap-1">
                <span className="truncate text-[0.5rem] font-semibold text-brand-blue">{price}</span>
                <span className="flex size-3 shrink-0 items-center justify-center rounded-full bg-brand-blue text-primary-foreground">
                  <Plus className="size-2" strokeWidth={3} />
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex items-center justify-between rounded-xl border border-border bg-card/70 px-2.5 py-1.5">
          <span className="flex items-center gap-1.5 text-[0.5625rem] font-medium text-muted-foreground">
            <ShoppingCart className="size-3 text-brand-blue" strokeWidth={1.75} />
            {t("3 items")} · <span className="font-semibold text-foreground">Rp397.000</span>
          </span>
          <span className="rounded-full bg-brand-blue px-2.5 py-0.5 text-[0.5625rem] font-semibold text-primary-foreground">
            {t("Checkout")}
          </span>
        </div>
      </div>
      <div className="pointer-events-none absolute -right-8 -top-10 size-28 rounded-full bg-brand-blue/20 blur-2xl" />
    </div>
  );
}

// Campaign landing page: one offer, a countdown and a single sign-up action.
function LandingVisual() {
  const { t } = useLanguage();
  return (
    <div aria-hidden className={frame}>
      <Chrome url="promo.brandmu.id" />
      <div className="flex flex-col items-center px-3.5 pt-3 text-center">
        <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/15 px-2 py-0.5 text-[0.4375rem] font-semibold uppercase tracking-wider text-primary">
          <Sparkles className="size-2" strokeWidth={2} />
          {t("Limited offer")}
        </span>
        <p className="mt-1.5 font-display text-[0.9375rem] font-bold leading-tight text-foreground">
          {t("Launch your brand")} <span className="text-gradient-brand">{t("in 7 days.")}</span>
        </p>
        <div className="mt-2 flex gap-1.5">
          {[
            ["02", "Days"],
            ["14", "Hrs"],
            ["36", "Mins"],
          ].map(([value, label]) => (
            <div key={label} className="w-10 rounded-lg border border-border bg-card/70 py-1">
              <p className="font-display text-[0.6875rem] font-bold leading-none text-foreground">{value}</p>
              <p className="mt-0.5 text-[0.375rem] uppercase tracking-wider text-muted-foreground">{t(label ?? "")}</p>
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex w-full max-w-52 items-center gap-1 rounded-full border border-border bg-card/70 p-1 pl-2.5">
          <span className="flex-1 truncate text-left text-[0.5rem] text-muted-foreground">{t("Your email")}</span>
          <span className="flex items-center gap-1 rounded-full bg-linear-to-r from-primary to-brand-blue px-2.5 py-1 text-[0.5rem] font-semibold text-primary-foreground shadow-glow">
            {t("Claim")}
            <MousePointerClick className="size-2.5" strokeWidth={1.75} />
          </span>
        </div>
        <div className="mt-2 flex items-center gap-1.5 text-[0.4375rem] text-muted-foreground">
          <span className="flex gap-0.5 text-primary">
            {[0, 1, 2, 3, 4].map((index) => (
              <Star key={index} className="size-2 fill-current" strokeWidth={0} />
            ))}
          </span>
          {t("Loved by early customers")}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-10 -bottom-12 h-24 rounded-full bg-primary/20 blur-2xl" />
    </div>
  );
}

type Service = {
  number: string;
  title: string;
  description: string;
  features: string[];
  visual: ReactNode;
  // Per-card accent: border, glow wash and check color.
  border: string;
  wash: string;
  accent: string;
};

const services: Service[] = [
  {
    number: "01",
    title: "Business Website",
    description:
      "A professional website that introduces your brand, builds credibility, and helps customers discover your business.",
    features: ["Modern Business Profile", "Responsive Layout", "Contact & WhatsApp Integration"],
    visual: <BusinessVisual />,
    border: "hover:border-primary/50",
    wash: "from-primary/20 via-transparent to-transparent",
    accent: "text-primary",
  },
  {
    number: "02",
    title: "E-Commerce Website",
    description:
      "A digital storefront designed to showcase your products and make online shopping easier.",
    features: ["Product Showcase", "Shopping Cart Interface", "Simple Checkout Experience"],
    visual: <StoreVisual />,
    border: "hover:border-brand-blue/50",
    wash: "from-transparent via-transparent to-brand-blue/25",
    accent: "text-brand-blue",
  },
  {
    number: "03",
    title: "Landing Page",
    description:
      "A focused landing page designed to communicate your offer and encourage visitors to take action.",
    features: ["Conversion-Focused Layout", "Clear Call-to-Action", "Campaign-Ready Design"],
    visual: <LandingVisual />,
    border: "hover:border-primary/50",
    wash: "from-primary/15 via-transparent to-brand-blue/20",
    accent: "text-gradient-brand",
  },
];

const card = {
  ...revealRise,
  hover: cardHover,
};

const cardGlow = {
  hidden: { opacity: 0 },
  show: { opacity: 0 },
  hover: { opacity: 1, transition: { duration: 0.35 } },
};

export function Services() {
  const { t } = useLanguage();
  return (
    <MotionConfig reducedMotion="user">
      <section id="services" className="relative isolate overflow-x-clip">
        <SectionLine />
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-32 -z-10 h-80 w-[min(40rem,100%)] rounded-full bg-brand-blue/10 blur-3xl md:orb-drift-reverse"
        />
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
          <SectionHeading
            label={t("What We Offer")}
            text={t("From a professional online presence to a complete digital storefront, we build websites that help your business move forward.")}
          >{t("Everything Your Business Needs to")}{" "}
            <span className="text-gradient-brand">{t("Grow Digitally.")}</span>
          </SectionHeading>

          <motion.ul
            variants={revealGroup}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6"
          >
            {services.map((service) => (
              <motion.li
                key={service.number}
                variants={card}
                whileHover="hover"
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card/40 p-6 backdrop-blur-xl transition-[border-color,box-shadow] duration-500 hover:shadow-depth last:md:col-span-2 last:lg:col-span-1 sm:p-7",
                  service.border,
                )}
              >
                <motion.div
                  aria-hidden
                  variants={cardGlow}
                  className={cn(
                    "pointer-events-none absolute inset-0 bg-linear-to-br",
                    service.wash,
                  )}
                />
                <div className="relative flex flex-1 flex-col">
                  <div className="transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]">
                    {service.visual}
                  </div>
                  <div className="mt-7 flex items-baseline gap-3">
                    <span
                      className={cn(
                        "font-display text-sm font-bold tracking-widest transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-0.5",
                        service.accent,
                      )}
                    >
                      {service.number}
                    </span>
                    <span
                      aria-hidden
                      className="h-px flex-1 bg-border transition-colors duration-500 group-hover:bg-primary/40"
                    />
                  </div>
                  <h3 className="mt-4 text-2xl font-bold">{t(service.title)}</h3>
                  <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                    {t(service.description)}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-border pt-6">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-foreground"
                      >
                        <Check
                          aria-hidden
                          className={cn(
                            "mt-1 size-3.5 shrink-0",
                            service.accent === "text-brand-blue"
                              ? "text-brand-blue"
                              : "text-primary",
                          )}
                          strokeWidth={2}
                        />
                        {t(feature)}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
    </MotionConfig>
  );
}
