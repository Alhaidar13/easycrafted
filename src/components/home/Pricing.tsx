import { ArrowRight } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { useEffect, useState } from "react";

import { BookingModal } from "./BookingModal";
import { useLanguage } from "@/components/site/LanguageProvider";
import type { PackageId } from "@/config/pricing";

import { Button } from "@/components/ui/button";
import { getPackageOffers, getPricing, periodLabel, pricingText } from "@/config/pricing";

import { cardHover, revealGroup, revealRise, revealViewport } from "./reveal";
import { SectionHeading } from "./SectionHeading";
import { SectionLine } from "./SectionLine";



const card = {
  ...revealRise,
  hover: cardHover,
};

export function Pricing() {
  const { language } = useLanguage();
  const text = pricingText[language];
  const [selected, setSelected] = useState<PackageId | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  // Re-read the clock every minute so prices switch on their own when the period changes.
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const { current, previous } = getPricing(now);
  const offers = getPackageOffers(now, language);

  return (
    <MotionConfig reducedMotion="user">
      <section id="pricing" className="relative isolate overflow-x-clip">
        <SectionLine />
        <div
          aria-hidden
          className="pointer-events-none absolute left-0 top-32 -z-10 h-80 w-[min(40rem,100%)] rounded-full bg-primary/10 blur-3xl md:orb-drift"
        />
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
          <SectionHeading label={text.sectionLabel} text={text.sectionText}>
            {text.headingLead} <span className="text-gradient-brand">{text.headingAccent}</span>
          </SectionHeading>

          <p
            data-testid="pricing-period"
            className="mx-auto mt-8 w-fit rounded-full border border-border bg-card/40 px-5 py-2 text-center text-sm font-medium text-foreground backdrop-blur-xl"
          >
            {text.periodPrefix} {periodLabel(current, language)}
          </p>

          <motion.ul
            variants={revealGroup}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="mt-10 grid gap-5 md:grid-cols-3 lg:gap-6"
          >
            {offers.map((offer) => (
              <motion.li
                key={offer.id}
                variants={card}
                whileHover="hover"
                data-testid={`pricing-card-${offer.id}`}
                className="group relative flex flex-col rounded-3xl border border-border bg-card/40 p-6 backdrop-blur-xl transition-[border-color,box-shadow] duration-500 hover:border-primary/50 hover:shadow-depth sm:p-7"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  {offer.tier}
                </p>
                <h3 className="mt-3 text-2xl font-bold">{offer.name}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{offer.description}</p>

                <div className="mt-auto pt-8">
                  <div className="border-t border-border pt-6">
                    <p className="text-xs text-muted-foreground">{text.currentPriceLabel}</p>
                    <p className="mt-1 font-display text-4xl font-extrabold tracking-tight text-foreground lg:text-[2.5rem]">
                      {offer.price}
                    </p>
                    <p className="mt-3 text-xs text-muted-foreground">
                      {text.previousPriceLabel} ({periodLabel(previous, language)}):{" "}
                      <s className="text-sm">{offer.previousPrice}</s>
                    </p>
                  </div>
                  {offer.orderHref ? (
                    <Button className="group/cta mt-6 w-full" onClick={() => { setNow(new Date()); setSelected(offer.id); setBookingOpen(true); }}>
                        {text.cta}
                        <ArrowRight
                          aria-hidden
                          className="transition-transform duration-300 group-hover/cta:translate-x-0.5"
                        />
                    </Button>
                  ) : null}
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
      <BookingModal offer={offers.find(offer => offer.id === selected)} open={bookingOpen} onOpenChange={setBookingOpen} refreshPrices={() => setNow(new Date())} />
    </MotionConfig>
  );
}
