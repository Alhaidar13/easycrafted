import { Mail, MapPin, MessageCircle } from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import { contact } from "@/config/site";

import { ContactForm } from "./ContactForm";
import { revealGroup, revealItem, revealViewport } from "./reveal";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="contact" className="relative isolate">
        <div aria-hidden className="pointer-events-none absolute right-0 top-20 -z-10 size-96 rounded-full bg-brand-pink/10 blur-3xl" />
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <SectionHeading
                align="left"
                label="Kontak"
                title="Ceritakan kebutuhan website Anda"
                gradientFrom={2}
                text="Isi form di samping, atau langsung chat lewat WhatsApp. Konsultasi awalnya gratis."
              />
              <motion.ul variants={revealGroup} initial="hidden" whileInView="show" viewport={revealViewport} className="mt-8 space-y-4 text-sm">
                {contact.whatsappUrl ? (
                  <motion.li variants={revealItem}>
                    <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground">
                      <span className="flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/5"><MessageCircle aria-hidden className="size-4 text-brand-pink" /></span>
                      WhatsApp {contact.whatsapp}
                    </a>
                  </motion.li>
                ) : null}
                {contact.email ? (
                  <motion.li variants={revealItem}>
                    <a href={`mailto:${contact.email}`} className="flex items-center gap-3 break-all text-muted-foreground transition-colors hover:text-foreground">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5"><Mail aria-hidden className="size-4 text-brand-pink" /></span>
                      {contact.email}
                    </a>
                  </motion.li>
                ) : null}
                <motion.li variants={revealItem} className="flex items-center gap-3 text-muted-foreground">
                  <span className="flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/5"><MapPin aria-hidden className="size-4 text-brand-pink" /></span>
                  {contact.location}
                </motion.li>
              </motion.ul>
            </div>
            <motion.div variants={revealItem} initial="hidden" whileInView="show" viewport={revealViewport} className="glass rounded-3xl p-5 sm:p-8">
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
