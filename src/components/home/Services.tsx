import { Check, FileText, Megaphone, ShoppingBag } from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import { SpotlightCard } from "@/components/ui-fx/SpotlightCard";

import { revealGroup, revealRise, revealViewport } from "./reveal";
import { SectionHeading } from "./SectionHeading";

const services = [
  {
    icon: FileText,
    title: "Website Bisnis",
    text: "Website profesional untuk memperkenalkan bisnis, membangun kepercayaan, dan memudahkan pelanggan menemukan Anda.",
    items: ["Profil bisnis yang modern", "Tampilan responsif", "Kontak dan WhatsApp"],
    glow: "from-brand-pink/25",
  },
  {
    icon: ShoppingBag,
    title: "Toko Online",
    text: "Etalase digital untuk menampilkan produk dan membuat belanja online lebih mudah.",
    items: ["Etalase produk", "Keranjang belanja", "Checkout yang sederhana"],
    glow: "from-brand-orange/25",
  },
  {
    icon: Megaphone,
    title: "Landing Page",
    text: "Halaman fokus yang menyampaikan penawaran Anda dan mengajak pengunjung bertindak.",
    items: ["Tata letak fokus konversi", "Ajakan bertindak jelas", "Siap untuk kampanye"],
    glow: "from-brand-violet/30",
  },
];

export function Services() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="services" className="relative isolate">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-24 -z-10 h-80 w-[40rem] max-w-full -translate-x-1/2 rounded-full bg-brand-violet/10 blur-3xl" />
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <SectionHeading
            label="Layanan"
            title="Pilih website yang cocok dengan kebutuhan Anda"
            gradientFrom={4}
            text="Dari halaman promosi sederhana sampai toko online lengkap."
          />
          <motion.ul variants={revealGroup} initial="hidden" whileInView="show" viewport={revealViewport} className="mt-14 grid gap-5 md:grid-cols-3">
            {services.map(({ icon: Icon, title, text, items, glow }) => (
              <motion.li key={title} variants={revealRise} whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}>
                <SpotlightCard className="h-full p-6 sm:p-7">
                  <div aria-hidden className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-linear-to-b ${glow} to-transparent`} />
                  <span className="relative flex size-12 items-center justify-center rounded-2xl border border-white/15 bg-white/8">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="relative mt-6 text-2xl font-medium">{title}</h3>
                  <p className="relative mt-3 text-sm text-muted-foreground sm:text-base">{text}</p>
                  <ul className="relative mt-6 space-y-3 border-t border-white/10 pt-6">
                    {items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-foreground/90">
                        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-pink" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
    </MotionConfig>
  );
}
