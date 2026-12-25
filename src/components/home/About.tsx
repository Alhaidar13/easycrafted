import { MotionConfig, motion } from "motion/react";

import { SpotlightCard } from "@/components/ui-fx/SpotlightCard";

import { revealGroup, revealItem, revealViewport } from "./reveal";
import { SectionHeading } from "./SectionHeading";

const points = [
  { title: "Kami dengarkan dulu", text: "Sebelum mulai, kita ngobrol soal bisnis, target, dan kebutuhan Anda." },
  { title: "Tampilan yang rapi", text: "Desain bersih dan konsisten, supaya bisnis Anda terlihat profesional." },
  { title: "Nyaman di semua layar", text: "Website enak dibuka di HP, tablet, maupun laptop." },
];

export function About() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="about" className="relative isolate">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
            <SectionHeading
              align="left"
              label="Tentang KrafNifo"
              title="Kami bantu bisnis tampil lebih meyakinkan di internet"
              gradientFrom={5}
              text="KrafNifo membuat website untuk UMKM dan bisnis yang sedang berkembang. Kami percaya setiap bisnis layak punya rumah digital yang jelas, rapi, dan mudah dihubungi."
            />
            <motion.ul variants={revealGroup} initial="hidden" whileInView="show" viewport={revealViewport} className="grid gap-4">
              {points.map((p, i) => (
                <motion.li key={p.title} variants={revealItem}>
                  <SpotlightCard className="rounded-2xl p-5 sm:p-6">
                    <div className="flex gap-4">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-sm font-medium text-brand-pink">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="text-lg font-medium">{p.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground sm:text-base">{p.text}</p>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
