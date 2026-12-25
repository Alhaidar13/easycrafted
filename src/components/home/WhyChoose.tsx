import { Compass, Handshake, MonitorSmartphone, Palette, Search, Rocket } from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import { SpotlightCard } from "@/components/ui-fx/SpotlightCard";

import { revealGroup, revealPop, revealViewport } from "./reveal";
import { SectionHeading } from "./SectionHeading";

const reasons = [
  { icon: Handshake, title: "Konsultasi awal gratis", text: "Bahas kebutuhan dan arah website sebelum mulai." },
  { icon: MonitorSmartphone, title: "Tampilan responsif", text: "Konsisten dan nyaman di HP, tablet, dan komputer." },
  { icon: Palette, title: "Desain sesuai merek", text: "Warna dan gaya mengikuti identitas bisnis Anda." },
  { icon: Search, title: "SEO dasar", text: "Fondasi SEO halaman supaya mudah dipahami mesin pencari." },
  { icon: Compass, title: "Mudah dijelajahi", text: "Tata letak jelas, pengunjung cepat menemukan info." },
  { icon: Rocket, title: "Dibantu sampai tayang", text: "Kami temani proses meluncurkan website Anda." },
];

export function WhyChoose() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="why" className="relative isolate">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <SectionHeading
            label="Kenapa KrafNifo"
            title="Dibuat dengan teliti, dari awal sampai tayang"
            gradientFrom={3}
            text="Hal-hal yang kami perhatikan di setiap proyek."
          />
          <motion.ul variants={revealGroup} initial="hidden" whileInView="show" viewport={revealViewport} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ icon: Icon, title, text }) => (
              <motion.li key={title} variants={revealPop}>
                <SpotlightCard className="h-full rounded-2xl p-6">
                  <Icon aria-hidden className="size-6 text-brand-pink" />
                  <h3 className="mt-5 text-lg font-medium">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{text}</p>
                </SpotlightCard>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
    </MotionConfig>
  );
}
