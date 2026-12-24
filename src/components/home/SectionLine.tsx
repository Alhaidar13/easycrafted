import { motion } from "motion/react";

import { revealLine, revealViewport } from "./reveal";

// Soft light line that draws in as a section scrolls into view.
export function SectionLine() {
  return (
    <motion.div
      aria-hidden
      variants={revealLine}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
      className="glow-line pointer-events-none absolute inset-x-0 top-0 mx-auto h-px max-w-3xl"
    />
  );
}
