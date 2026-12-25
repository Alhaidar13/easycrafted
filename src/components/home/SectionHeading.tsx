import { motion } from "motion/react";
import type { ReactNode } from "react";

import { TextReveal } from "@/components/ui-fx/TextReveal";
import { cn } from "@/lib/utils";

import { revealItem, revealLabel, revealViewport } from "./reveal";

export function SectionHeading({
  label,
  title,
  gradientFrom,
  text,
  align = "center",
  children,
}: {
  label: string;
  title: string;
  /** Indeks kata pertama yang digradien. */
  gradientFrom?: number | undefined;
  text?: string;
  align?: "center" | "left";
  children?: ReactNode;
}) {
  return (
    <header className={cn("max-w-2xl", align === "center" ? "mx-auto text-center" : "text-left")}>
      <motion.p
        variants={revealLabel}
        initial="hidden"
        whileInView="show"
        viewport={revealViewport}
        className="inline-flex items-center gap-2 rounded-full border border-border bg-accent px-4 py-1.5 text-xs font-medium text-muted-foreground"
      >
        <span aria-hidden className="size-1.5 rounded-full bg-brand-pink shadow-[0_0_10px_var(--brand-pink)]" />
        {label}
      </motion.p>
      <TextReveal
        text={title}
        as="h2"
        gradientFrom={gradientFrom}
        className="mt-5 text-balance text-3xl font-medium sm:text-4xl lg:text-5xl"
      />
      {text ? (
        <motion.p
          variants={revealItem}
          initial="hidden"
          whileInView="show"
          viewport={revealViewport}
          className="mt-5 text-pretty text-base text-muted-foreground sm:text-lg"
        >
          {text}
        </motion.p>
      ) : null}
      {children}
    </header>
  );
}
