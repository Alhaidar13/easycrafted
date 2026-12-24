import { useLanguage } from "@/components/site/LanguageProvider";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

// Browser-style frame. Sizes inside use container units (cqw) so the same
// mockup stays in proportion in a card and in the larger preview dialog.
function Frame({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const { t } = useLanguage();
  return (
    <div
      aria-hidden
      className={cn(
        "@container select-none overflow-hidden rounded-2xl border border-border shadow-glow",
        className,
      )}
    >
      <div className="flex items-center gap-[1.2cqw] border-b border-current/10 px-[3cqw] py-[1.8cqw]">
        <span className="size-[1.6cqw] rounded-full bg-current opacity-30" />
        <span className="size-[1.6cqw] rounded-full bg-current opacity-20" />
        <span className="size-[1.6cqw] rounded-full bg-current opacity-10" />
        <span className="ml-[2cqw] flex-1 rounded-full bg-current/5 px-[2.5cqw] py-[0.6cqw] text-center text-[1.9cqw] tracking-wide opacity-70">
          {t(label)}
        </span>
      </div>
      <div className="aspect-16/10 overflow-hidden">
        {/* Zooms when the surrounding portfolio card is hovered. */}
        <div className="h-full transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover/card:scale-[1.08]">
          {children}
        </div>
      </div>
    </div>
  );
}

// Fashion: quiet, editorial, warm neutrals.
export function NoueMockup({ className }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <Frame label={t("NOUÉ · design concept")} className={cn("bg-noue-bg text-noue-ink", className)}>
      <div className="flex h-full flex-col px-[5cqw] pb-[3.5cqw] pt-[3cqw]">
        <div className="flex items-center justify-between text-[1.8cqw] uppercase tracking-[0.25em]">
          <span className="opacity-60">{t("Shop")}</span>
          <span className="font-display text-[3.2cqw] font-medium tracking-[0.45em]">{t("NOUÉ")}</span>
          <span className="opacity-60">{t("Bag")}</span>
        </div>
        <div className="mt-[3cqw] grid min-h-0 flex-1 grid-cols-[1fr_0.75fr] gap-[5cqw]">
          <div className="flex flex-col justify-center">
            <span className="text-[1.7cqw] uppercase tracking-[0.3em] text-noue-accent">{t("New Season")}</span>
            <span className="mt-[2cqw] font-display text-[7.2cqw] font-medium leading-none tracking-tight">{t("The Quiet")}<br />{t("Edit.")}</span>
            <span className="mt-[3.5cqw] w-fit border-b border-noue-ink pb-[0.6cqw] text-[1.8cqw] uppercase tracking-[0.25em]">{t("Shop the collection")}</span>
            <div className="mt-[4cqw] flex gap-[2cqw]">
              {[0, 1, 2].map((index) => (
                <span key={index} className="h-[9cqw] flex-1 rounded-[1cqw] bg-noue-accent/25" />
              ))}
            </div>
          </div>
          <div className="relative overflow-hidden rounded-t-full bg-linear-to-b from-noue-accent/70 to-noue-accent/20">
            <span className="absolute left-1/2 top-[16%] aspect-square w-[24%] -translate-x-1/2 rounded-full bg-noue-ink/85" />
            <span className="absolute bottom-0 left-1/2 h-[62%] w-[52%] -translate-x-1/2 rounded-t-[45%] bg-noue-ink/85" />
          </div>
        </div>
      </div>
    </Frame>
  );
}

// Food & beverage: bright, juicy, playful.
export function FruvellaMockup({ className }: { className?: string }) {
  const { t } = useLanguage();
  const juices = [
    { name: "Orange Sunrise", tone: "bg-fruvella-accent" },
    { name: "Green Garden", tone: "bg-fruvella-leaf" },
    { name: "Berry Bloom", tone: "bg-fruvella-berry" },
  ];
  return (
    <Frame
      label={t("Fruvella · design concept")}
      className={cn("bg-fruvella-bg text-fruvella-ink", className)}
    >
      <div className="flex h-full flex-col px-[5cqw] pb-[3.5cqw] pt-[3cqw]">
        <div className="flex items-center justify-between">
          <span className="font-display text-[3.4cqw] font-extrabold tracking-tight">{t("fruvella")}{" "}<span className="text-fruvella-accent">.</span>
          </span>
          <span className="rounded-full bg-fruvella-ink px-[2.6cqw] py-[0.9cqw] text-[1.8cqw] font-semibold text-fruvella-bg">{t("Cart")}</span>
        </div>
        <div className="mt-[2cqw] grid min-h-0 flex-1 grid-cols-[1fr_0.8fr] items-center gap-[4cqw]">
          <div>
            <span className="font-display text-[6.4cqw] font-extrabold leading-none tracking-tight">{t("Fresh. Pressed.")}<br />
              <span className="text-fruvella-accent">{t("Delivered.")}</span>
            </span>
            <span className="mt-[3cqw] block w-fit rounded-full bg-fruvella-accent px-[3.5cqw] py-[1.2cqw] text-[2cqw] font-bold text-fruvella-ink">{t("Order now")}</span>
          </div>
          <div className="relative aspect-square">
            <span className="absolute inset-[8%] rounded-full bg-fruvella-accent" />
            <span className="absolute inset-[22%] rounded-full border-[0.8cqw] border-fruvella-bg/60" />
            <span className="absolute right-0 top-[4%] aspect-square w-[34%] rounded-full bg-fruvella-leaf" />
            <span className="absolute bottom-[2%] left-0 aspect-square w-[28%] rounded-full bg-fruvella-berry" />
          </div>
        </div>
        <div className="mt-[2cqw] grid grid-cols-3 gap-[2cqw]">
          {juices.map(({ name, tone }) => (
            <span
              key={t(name)}
              className="flex items-center gap-[1.5cqw] rounded-full bg-fruvella-ink/8 p-[1cqw] pr-[2cqw] text-[1.7cqw] font-semibold"
            >
              <span className={cn("size-[4cqw] shrink-0 rounded-full", tone)} />
              <span className="truncate">{t(name)}</span>
            </span>
          ))}
        </div>
      </div>
    </Frame>
  );
}

// Restaurant: warm, dark, candle-lit.
export function DineEaseMockup({ className }: { className?: string }) {
  const { t } = useLanguage();
  const menu = ["Starters", "Mains", "Desserts", "Drinks"];
  return (
    <Frame label={t("DineEase · design concept")} className={cn("bg-dine-bg text-dine-ink", className)}>
      <div className="relative flex h-full flex-col px-[5cqw] pb-[3.5cqw] pt-[3cqw]">
        <span className="pointer-events-none absolute -right-[10%] -top-[20%] aspect-square w-[55%] rounded-full bg-dine-wine/50 blur-[6cqw]" />
        <div className="relative flex items-center justify-between">
          <span className="font-display text-[3.2cqw] font-bold text-dine-accent">{t("DineEase")}</span>
          <span className="rounded-full border border-dine-accent px-[2.6cqw] py-[0.8cqw] text-[1.8cqw] font-semibold text-dine-accent">{t("Reserve")}</span>
        </div>
        <div className="relative mt-[2cqw] grid min-h-0 flex-1 grid-cols-[1fr_0.85fr] items-center gap-[5cqw]">
          <div>
            <span className="text-[1.7cqw] uppercase tracking-[0.3em] text-dine-accent">{t("Open tonight")}</span>
            <span className="mt-[2cqw] block font-display text-[6cqw] font-bold leading-[1.05] tracking-tight">{t("Your table")}<br />{t("is waiting.")}</span>
            <div className="mt-[3.5cqw] flex gap-[1.5cqw] text-[1.7cqw] font-medium">
              {["Menu", "Hours", "Location"].map((tab, index) => (
                <span
                  key={t(tab)}
                  className={cn(
                    "rounded-full px-[2.4cqw] py-[0.8cqw]",
                    index === 0 ? "bg-dine-accent text-dine-bg" : "bg-dine-ink/10",
                  )}
                >
                  {t(tab)}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-[2.5cqw] border border-dine-ink/15 bg-dine-ink/5 p-[3cqw]">
            <span className="text-[1.7cqw] uppercase tracking-[0.3em] opacity-60">{t("Menu")}</span>
            <div className="mt-[1.5cqw] space-y-[1.8cqw]">
              {menu.map((course) => (
                <div key={t(course)} className="flex items-baseline gap-[1.5cqw] text-[2.1cqw]">
                  <span className="font-display font-semibold">{t(course)}</span>
                  <span className="flex-1 border-b border-dotted border-dine-ink/30" />
                  <span className="size-[1.2cqw] rounded-full bg-dine-accent" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

// Beauty & fragrance: soft blush, gold, quiet luxury.
export function VelloraeMockup({ className }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <Frame
      label={t("VELLORAE · design concept")}
      className={cn("bg-vellorae-bg text-vellorae-ink", className)}
    >
      <div className="flex h-full flex-col px-[5cqw] pb-[3.5cqw] pt-[3cqw]">
        <div className="flex items-center justify-between text-[1.8cqw] uppercase tracking-[0.25em]">
          <span className="opacity-60">{t("Discover")}</span>
          <span className="font-display text-[3cqw] font-medium tracking-[0.5em]">{t("VELLORAE")}</span>
          <span className="opacity-60">{t("Bag")}</span>
        </div>
        <div className="mt-[3cqw] grid min-h-0 flex-1 grid-cols-[0.8fr_1fr] gap-[5cqw]">
          <div className="relative overflow-hidden rounded-[3cqw] bg-linear-to-b from-vellorae-rose/70 to-vellorae-accent/30">
            <span className="absolute left-1/2 top-[12%] h-[12%] w-[16%] -translate-x-1/2 rounded-[0.8cqw] bg-vellorae-accent" />
            <span className="absolute left-1/2 top-[24%] h-[6%] w-[9%] -translate-x-1/2 bg-vellorae-accent/70" />
            <span className="absolute bottom-[12%] left-1/2 flex h-[58%] w-[44%] -translate-x-1/2 items-center justify-center rounded-[2.5cqw] bg-vellorae-ink/90">
              <span className="h-[30%] w-[60%] rounded-[0.6cqw] border border-vellorae-accent/80" />
            </span>
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-[1.7cqw] uppercase tracking-[0.3em] text-vellorae-accent">{t("Eau de Parfum")}</span>
            <span className="mt-[2cqw] font-display text-[6.4cqw] font-medium leading-none tracking-tight">{t("A scent,")}<br />{t("remembered.")}</span>
            <span className="mt-[3.5cqw] w-fit rounded-full bg-vellorae-ink px-[3.5cqw] py-[1.2cqw] text-[1.8cqw] uppercase tracking-[0.2em] text-vellorae-bg">{t("Shop now")}</span>
            <div className="mt-[4cqw] flex gap-[1.5cqw] text-[1.6cqw] uppercase tracking-[0.2em]">
              {["Floral", "Amber", "Woody"].map((note) => (
                <span
                  key={t(note)}
                  className="rounded-full border border-vellorae-ink/25 px-[2cqw] py-[0.6cqw]"
                >
                  {t(note)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

// Professional services: structured, calm, trustworthy.
export function LegalCraftMockup({ className }: { className?: string }) {
  const { t } = useLanguage();
  const areas = ["Corporate", "Property", "Family", "Contracts"];
  return (
    <Frame
      label={t("LegalCraft · design concept")}
      className={cn("bg-legal-bg text-legal-ink", className)}
    >
      <div className="flex h-full flex-col px-[5cqw] pb-[3.5cqw] pt-[3cqw]">
        <div className="flex items-center justify-between">
          <span className="font-display text-[3.2cqw] font-bold tracking-tight">{t("Legal")}{" "}<span className="text-legal-accent">{t("Craft")}</span>
          </span>
          <div className="flex items-center gap-[3cqw] text-[1.8cqw] font-medium">
            <span className="opacity-60">{t("Practice")}</span>
            <span className="opacity-60">{t("About")}</span>
            <span className="rounded-[1cqw] bg-legal-ink px-[2.6cqw] py-[0.9cqw] font-semibold text-legal-bg">{t("Consult")}</span>
          </div>
        </div>
        <div className="mt-[3cqw] grid min-h-0 flex-1 grid-cols-[1fr_0.8fr] items-center gap-[5cqw]">
          <div>
            <span className="block h-[0.5cqw] w-[8cqw] bg-legal-accent" />
            <span className="mt-[2.5cqw] block font-display text-[5.8cqw] font-bold leading-[1.05] tracking-tight">{t("Clear counsel.")}<br />{t("Structured for you.")}</span>
            <span className="mt-[3cqw] block h-[1cqw] w-[70%] rounded-full bg-legal-ink/15" />
            <span className="mt-[1.2cqw] block h-[1cqw] w-[50%] rounded-full bg-legal-ink/15" />
          </div>
          <div className="grid grid-cols-2 gap-[2cqw]">
            {areas.map((area) => (
              <div
                key={t(area)}
                className="rounded-[1.5cqw] border border-legal-ink/15 bg-legal-ink/5 p-[2.2cqw]"
              >
                <span className="block size-[3cqw] rounded-[0.8cqw] bg-legal-accent" />
                <span className="mt-[1.8cqw] block font-display text-[2.1cqw] font-semibold">
                  {t(area)}
                </span>
                <span className="mt-[1cqw] block h-[0.8cqw] w-[70%] rounded-full bg-legal-ink/15" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

// Fitness & wellness: dark, energetic, high contrast.
export function EasyFitMockup({ className }: { className?: string }) {
  const { t } = useLanguage();
  const programs = [
    { name: "Strength", width: "w-[85%]" },
    { name: "Cardio", width: "w-[65%]" },
    { name: "Mobility", width: "w-[45%]" },
  ];
  return (
    <Frame label={t("EasyFit · design concept")} className={cn("bg-fit-bg text-fit-ink", className)}>
      <div className="relative flex h-full flex-col px-[5cqw] pb-[3.5cqw] pt-[3cqw]">
        <span className="pointer-events-none absolute -bottom-[25%] -left-[10%] aspect-square w-[50%] rounded-full bg-fit-accent/25 blur-[6cqw]" />
        <div className="relative flex items-center justify-between">
          <span className="font-display text-[3.4cqw] font-extrabold italic tracking-tight">{t("EASY")}{" "}<span className="text-fit-accent">{t("FIT")}</span>
          </span>
          <span className="rounded-full bg-fit-accent px-[2.8cqw] py-[0.9cqw] text-[1.8cqw] font-bold text-fit-bg">{t("Join now")}</span>
        </div>
        <div className="relative mt-[2cqw] grid min-h-0 flex-1 grid-cols-[1fr_0.85fr] items-center gap-[5cqw]">
          <div>
            <span className="text-[1.7cqw] uppercase tracking-[0.3em] text-fit-accent">{t("Training programs")}</span>
            <span className="mt-[2cqw] block font-display text-[7cqw] font-extrabold uppercase italic leading-[0.95] tracking-tight">{t("Train with")}<br />{t("purpose.")}</span>
            <div className="mt-[3.5cqw] flex gap-[1.5cqw] text-[1.7cqw] font-semibold">
              {["Programs", "Coaches", "Membership"].map((tab, index) => (
                <span
                  key={t(tab)}
                  className={cn(
                    "rounded-full px-[2.4cqw] py-[0.8cqw]",
                    index === 0 ? "bg-fit-ink text-fit-bg" : "bg-fit-ink/10",
                  )}
                >
                  {t(tab)}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-[2cqw]">
            {programs.map(({ name, width }) => (
              <div
                key={t(name)}
                className="rounded-[2cqw] border border-fit-ink/15 bg-fit-ink/5 p-[2.4cqw]"
              >
                <span className="font-display text-[2.2cqw] font-bold">{t(name)}</span>
                <span className="mt-[1.4cqw] block h-[1cqw] rounded-full bg-fit-ink/10">
                  <span className={cn("block h-full rounded-full bg-fit-accent", width)} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}
