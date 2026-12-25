import { ArrowUpRight, Gauge, Layers, MessageCircle, Smartphone } from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import { Starfield } from "@/components/ui-fx/Starfield";
import { TextReveal } from "@/components/ui-fx/TextReveal";
import { Link } from "@tanstack/react-router";
import { contactHref } from "@/config/site";

import { ease } from "./reveal";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
});

export function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="home" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-black">
        <Starfield />

        {/* Planet bercahaya di bagian bawah, mengikuti referensi */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[46%] overflow-hidden sm:h-[52%]">
          <div
            className="planet-breathe absolute bottom-[-62%] left-1/2 aspect-square w-[150%] rounded-full sm:bottom-[-95%] sm:w-[120%] lg:w-[95%] xl:w-[80%]"
            style={{
              background:
                "radial-gradient(circle at 50% 0%, oklch(0.62 0.27 300) 0%, oklch(0.55 0.26 330) 14%, oklch(0.62 0.25 20) 26%, oklch(0.78 0.17 60) 34%, oklch(0.25 0.1 300) 48%, transparent 66%)",
              boxShadow: "0 -30px 120px -10px oklch(0.6 0.26 310 / 55%), 0 -4px 30px oklch(0.8 0.2 330 / 60%)",
              filter: "saturate(1.15)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black to-transparent" />
        </div>
        <div aria-hidden className="orb-drift pointer-events-none absolute -top-40 left-1/2 -z-10 h-[30rem] w-[44rem] max-w-full -translate-x-1/2 rounded-full bg-brand-violet/10 blur-3xl" />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col items-center px-5 pb-10 pt-28 text-center sm:px-8 sm:pt-32 lg:pt-36">
          <motion.p
            {...fadeUp(0.1)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-brand-orange backdrop-blur"
          >
            <span aria-hidden className="size-1.5 rounded-full bg-brand-orange shadow-[0_0_10px_var(--brand-orange)]" />
            Jasa Pembuatan Website
          </motion.p>

          <TextReveal
            as="h1"
            onMount
            delay={0.25}
            text="Website yang bikin bisnis Anda mudah dipercaya"
            className="mt-6 max-w-4xl text-balance text-[2.35rem] font-medium leading-[1.08] sm:text-6xl lg:text-7xl"
          />

          <motion.p {...fadeUp(0.9)} className="mt-6 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg">
            Kami buat landing page, website bisnis, dan toko online yang rapi, nyaman dibuka di HP, dan siap dipakai.
          </motion.p>

          <motion.div {...fadeUp(1.05)} className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <Link
              to="/"
              hash="portfolio"
              className="btn-sheen group relative inline-flex min-h-12 items-center gap-2 overflow-hidden rounded-full bg-white px-8 text-sm font-semibold text-black shadow-[0_0_44px_-6px_oklch(0.75_0.2_330/0.7)] ring-4 ring-white/15 transition-transform duration-300 hover:-translate-y-0.5 hover:scale-[1.03] focus-visible:outline-hidden focus-visible:ring-ring"
            >
              Lihat Karya Kami
              <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            {contactHref ? (
              <a
                href={contactHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 px-7 text-sm font-medium text-foreground transition-colors hover:bg-white/10 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <MessageCircle aria-hidden className="size-4" />
                Konsultasi Dulu
              </a>
            ) : null}
          </motion.div>

          {/* Kartu kaca melayang */}
          <div className="relative mt-14 grid w-full max-w-5xl gap-4 text-left sm:mt-20 lg:mt-auto lg:grid-cols-[1fr_auto_1fr] lg:items-end lg:gap-0 lg:pt-16">
            <motion.article
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 1.2 }}
              className="lg:max-w-sm lg:justify-self-start"
            >
              <div className="glass float-slow rounded-3xl bg-black/50 p-5 sm:p-6">
                <p className="text-xs text-muted-foreground">Yang Anda dapat</p>
                <p className="mt-2 text-2xl font-medium sm:text-3xl">Satu website, semua beres</p>
                <p className="mt-1 text-sm text-muted-foreground">Dari desain sampai siap tayang.</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {[
                    { icon: Smartphone, label: "Nyaman di HP" },
                    { icon: Gauge, label: "Ringan dibuka" },
                    { icon: Layers, label: "Rapi dan jelas" },
                  ].map(({ icon: Icon, label }) => (
                    <li key={label} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/8 px-3 py-1.5 text-xs text-foreground">
                      <Icon aria-hidden className="size-3.5 text-brand-pink" />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>

            <div className="hidden lg:block lg:w-24" aria-hidden />

            <motion.article
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 1.35 }}
              className="lg:max-w-sm lg:justify-self-end"
            >
              <div className="glass float-slow-alt rounded-3xl bg-black/50 p-3 sm:p-4">
                <p className="px-2 pt-1 text-xs text-muted-foreground">Pilihan layanan</p>
                <ul className="mt-3 space-y-2">
                  {[
                    { name: "Landing Page", note: "Fokus satu tujuan", tone: "from-brand-violet/35 to-brand-violet/10" },
                    { name: "Website Bisnis", note: "Profil dan layanan", tone: "from-brand-pink/30 to-brand-violet/10" },
                    { name: "Toko Online", note: "Katalog sampai checkout", tone: "from-brand-orange/30 to-brand-pink/10" },
                  ].map((s) => (
                    <li key={s.name} className={`flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-linear-to-br ${s.tone} px-4 py-3`}>
                      <span className="text-sm font-medium">{s.name}</span>
                      <span className="text-right text-xs text-muted-foreground">{s.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
