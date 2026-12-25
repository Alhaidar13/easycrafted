import { MotionConfig, motion } from "motion/react";
import { Quote } from "lucide-react";
import { useState } from "react";

import { testimonials, type Testimonial } from "@/config/testimonials";
import { cn } from "@/lib/utils";

import { revealItem, revealViewport } from "./reveal";
import { SectionHeading } from "./SectionHeading";

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");
}

function Card({ item, hidden }: { item: Testimonial; hidden: boolean }) {
  return (
    <li aria-hidden={hidden || undefined} className="w-[18.5rem] shrink-0 sm:w-[22rem]">
      <figure className="glass flex h-full flex-col rounded-3xl p-5 sm:p-6">
        <Quote aria-hidden className="size-5 text-brand-pink" />
        <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground/90 sm:text-base">{item.quote}</blockquote>
        <figcaption className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
          {item.photo ? (
            <img src={item.photo} alt={hidden ? "" : `Foto ${item.name}`} loading="lazy" decoding="async" width={44} height={44} className="size-11 shrink-0 rounded-full object-cover" />
          ) : (
            <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-brand-violet to-brand-pink text-sm font-medium">
              {initials(item.name)}
            </span>
          )}
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium">{item.name}</span>
            <span className="block truncate text-xs text-muted-foreground">{item.profession}</span>
          </span>
        </figcaption>
      </figure>
    </li>
  );
}

function Row({ items, reverse, duration }: { items: Testimonial[]; reverse: boolean; duration: string }) {
  const [paused, setPaused] = useState(false);
  // Dua salinan identik: translasi -50% menyambung mulus tanpa loncatan.
  return (
    <div
      className="marquee-fade overflow-hidden py-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <ul
        className={cn("marquee-track flex w-max gap-4 sm:gap-5", reverse && "marquee-reverse", paused && "marquee-paused")}
        style={{ ["--marquee-duration" as string]: duration }}
      >
        {[0, 1].map((copy) =>
          items.map((item, i) => <Card key={`${copy}-${i}`} item={item} hidden={copy === 1} />),
        )}
      </ul>
    </div>
  );
}

export function Testimonials() {
  // Tanpa testimoni asli, bagian ini tidak ditampilkan. Tidak ada konten palsu.
  if (testimonials.length === 0) return null;
  const top = testimonials.slice(0, 6);
  const bottom = testimonials.slice(6, 12);
  return (
    <MotionConfig reducedMotion="user">
      <section id="testimonials" className="relative isolate overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 lg:pt-32">
          <SectionHeading label="Testimoni" title="Kata mereka yang sudah bekerja sama" gradientFrom={3} />
        </div>
        <motion.div variants={revealItem} initial="hidden" whileInView="show" viewport={revealViewport} className="mt-14 space-y-4 pb-24 sm:space-y-5 lg:pb-32">
          <Row items={top} reverse={false} duration="55s" />
          {bottom.length > 0 ? <Row items={bottom} reverse duration="62s" /> : null}
        </motion.div>
      </section>
    </MotionConfig>
  );
}
