import { motion, type Variants } from "motion/react";
import type { ElementType } from "react";

import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: (stagger: number) => ({ transition: { staggerChildren: stagger } }),
};
const word: Variants = {
  hidden: { opacity: 0, y: "0.5em", filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease } },
};

// Teks muncul kata demi kata (blur-in). Teks asli tetap utuh di DOM untuk pembaca layar.
export function TextReveal({
  text,
  as = "h2",
  className,
  stagger = 0.06,
  onMount = false,
  delay = 0,
  gradientFrom,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  stagger?: number;
  /** true = jalan saat dimuat (hero), false = saat masuk layar. */
  onMount?: boolean;
  delay?: number;
  /** Indeks kata pertama yang diberi warna gradien. */
  gradientFrom?: number | undefined;
}) {
  const Tag = motion.create(as);
  const words = text.split(" ");
  const trigger = onMount
    ? { initial: "hidden", animate: "show" }
    : { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "0px 0px -80px 0px" } };
  return (
    <Tag className={className} variants={container} custom={stagger} transition={{ delayChildren: delay }} {...trigger} aria-label={text}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} aria-hidden className="inline-block overflow-visible">
          <motion.span
            variants={word}
            className={cn(
              "inline-block will-change-transform",
              gradientFrom !== undefined && i >= gradientFrom && "text-gradient-brand",
            )}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? "\u00a0" : ""}
        </span>
      ))}
    </Tag>
  );
}
