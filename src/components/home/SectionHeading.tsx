import { useLanguage } from "@/components/site/LanguageProvider";
import { motion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { revealGroup, revealHeading, revealItem, revealLabel, revealViewport } from "./reveal";

// Centered label + headline + supporting text used at the top of home page sections.
export function SectionHeading({
  label,
  dot = "primary",
  children,
  text,
  className,
}: {
  label: string;
  dot?: "primary" | "blue";
  children: ReactNode;
  text?: string;
  className?: string;
}) {
  const { t } = useLanguage();
  return (
    <motion.div
      variants={revealGroup}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
      className={cn("mx-auto flex max-w-2xl flex-col items-center text-center", className)}
    >
      <motion.p
        variants={revealLabel}
        className="inline-flex items-center gap-2.5 rounded-full border border-border bg-accent px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground"
      >
        <span
          aria-hidden
          className={cn(
            "size-1.5 rounded-full shadow-glow-strong",
            dot === "blue" ? "bg-brand-blue" : "bg-primary",
          )}
        />
        {t(label)}
      </motion.p>
      <motion.h2
        variants={revealHeading}
        className="mt-6 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
      >
        {children}
      </motion.h2>
      {text ? (
        <motion.p variants={revealItem} className="mt-5 text-base text-muted-foreground sm:text-lg">
          {t(text)}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
