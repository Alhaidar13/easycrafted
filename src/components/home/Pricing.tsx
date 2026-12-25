import { ArrowRight, Check } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { useEffect, useState } from "react";

import type { PackageId } from "@/config/pricing";
import { getPackageOffers, getPricing, periodLabel, pricingText, sharedBonuses } from "@/config/pricing";
import { cn } from "@/lib/utils";

import { BookingModal } from "./BookingModal";
import { revealGroup, revealRise, revealViewport } from "./reveal";
import { SectionHeading } from "./SectionHeading";

// Seni abstrak tiap kartu (gambar dekoratif buatan sendiri, bukan karya portofolio).
const art: Record<PackageId, { src: string; tint: string; border: string; badge?: string }> = {
  starter: {
    src: "/images/pricing/starter.webp",
    tint: "from-[oklch(0.2_0.08_270)] via-[oklch(0.13_0.03_280)] to-[oklch(0.09_0.01_280)]",
    border: "border-white/10",
  },
  business: {
    src: "/images/pricing/creator.webp",
    tint: "from-[oklch(0.3_0.12_320)] via-[oklch(0.17_0.07_310)] to-[oklch(0.1_0.03_300)]",
    border: "border-brand-pink/40",
    badge: "Paling Populer",
  },
  commerce: {
    src: "/images/pricing/enterprise.webp",
    tint: "from-[oklch(0.3_0.07_185)] via-[oklch(0.16_0.04_190)] to-[oklch(0.09_0.01_200)]",
    border: "border-white/10",
  },
};

export function Pricing() {
  const text = pricingText;
  const [selected, setSelected] = useState<PackageId | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  // Baca jam tiap menit supaya harga berganti sendiri saat periode berubah.
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const { current, previous } = getPricing(now);
  const offers = getPackageOffers(now);

  return (
    <MotionConfig reducedMotion="user">
      <section id="pricing" className="relative isolate">
        <div aria-hidden className="orb-drift pointer-events-none absolute left-1/2 top-40 -z-10 h-96 w-[44rem] max-w-full -translate-x-1/2 rounded-full bg-brand-violet/15 blur-3xl" />
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <SectionHeading label={text.sectionLabel} title={`${text.headingLead} ${text.headingAccent}`} gradientFrom={4} text={text.sectionText}>
            <p
              data-testid="pricing-period"
              className="mx-auto mt-7 w-fit rounded-full border border-border bg-white/5 px-5 py-2 text-sm text-foreground backdrop-blur-xl"
            >
              {text.periodPrefix} {periodLabel(current)}
            </p>
          </SectionHeading>

          <motion.ul
            variants={revealGroup}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="mx-auto mt-14 grid max-w-md items-stretch gap-6 md:max-w-none md:grid-cols-3 md:gap-5 lg:gap-7"
          >
            {offers.map((offer) => {
              const a = art[offer.id];
              const featured = offer.id === "business";
              return (
                <motion.li
                  key={offer.id}
                  variants={revealRise}
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                  data-testid={`pricing-card-${offer.id}`}
                  className={cn("relative flex", featured && "md:-my-5")}
                >
                  <article
                    className={cn(
                      "relative flex w-full flex-col overflow-hidden rounded-[2rem] border bg-linear-to-b p-3 shadow-depth sm:p-4",
                      a.tint,
                      a.border,
                      featured && "shadow-[0_0_0_1px_var(--brand-pink),0_40px_90px_-30px_var(--brand-pink)]",
                    )}
                  >
                    <div className="relative overflow-hidden rounded-[1.5rem]">
                      <img
                        src={a.src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        width={1000}
                        height={513}
                        className="aspect-[16/8] w-full object-cover"
                      />
                      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
                      {a.badge ? (
                        <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                          {a.badge}
                        </span>
                      ) : null}
                    </div>

                    <div className="flex flex-1 flex-col px-3 pb-3 pt-6 sm:px-4">
                      <p className="text-xs font-medium text-muted-foreground">{offer.tier}</p>
                      <h3 className="mt-1 text-2xl font-medium sm:text-3xl">{offer.name}</h3>
                      <p className="mt-3 text-sm text-muted-foreground">{offer.description}</p>

                      <p className="mt-7 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                        <span className="text-4xl font-medium tracking-tight sm:text-[2.6rem]">{offer.price}</span>
                        <span className="text-sm text-muted-foreground">{text.priceSuffix}</span>
                      </p>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {text.previousPriceLabel} ({periodLabel(previous)}): <s>{offer.previousPrice}</s>
                      </p>

                      {offer.orderHref ? (
                        <button
                          type="button"
                          onClick={() => {
                            setNow(new Date());
                            setSelected(offer.id);
                            setBookingOpen(true);
                          }}
                          className={cn(
                            "btn-sheen group relative mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-2xl px-5 text-sm font-medium transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                            featured
                              ? "bg-linear-to-r from-brand-violet/80 via-brand-pink/70 to-brand-orange/60 text-white shadow-[0_0_36px_-8px_var(--brand-pink)]"
                              : "border border-white/15 bg-white/10 text-foreground hover:bg-white/15",
                          )}
                        >
                          {text.cta}
                          <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </button>
                      ) : null}

                      <div className="my-6 h-px bg-white/10" />

                      <h4 className="text-sm font-medium">{text.contentsTitle}</h4>
                      <ul className="mt-4 space-y-3">
                        {offer.features.map((f) => (
                          <li key={f} className="flex items-start gap-3 text-sm text-foreground/90">
                            <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-white/25">
                              <Check className="size-3" />
                            </span>
                            {f}
                          </li>
                        ))}
                      </ul>

                      <h4 className="mt-7 text-sm font-medium">{text.bonusTitle}</h4>
                      <ul className="mt-4 space-y-3">
                        {sharedBonuses.map((f) => (
                          <li key={f} className="flex items-start gap-3 text-sm text-muted-foreground">
                            <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-white/15">
                              <Check className="size-3" />
                            </span>
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </section>
      <BookingModal
        offer={offers.find((o) => o.id === selected)}
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        refreshPrices={() => setNow(new Date())}
      />
    </MotionConfig>
  );
}
