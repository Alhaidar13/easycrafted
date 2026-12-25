import { Link } from "@tanstack/react-router";
import { AnimatePresence, MotionConfig, motion, useScroll } from "motion/react";
import { useEffect, useState } from "react";

import { contactHref, navLinks } from "@/config/site";
import { cn } from "@/lib/utils";

import { Logo } from "./Logo";

const ease = [0.22, 1, 0.36, 1] as const;

const ctaClass =
  "btn-sheen relative inline-flex min-h-11 items-center justify-center overflow-hidden rounded-full border border-brand-orange/40 bg-linear-to-r from-brand-orange/15 via-brand-pink/20 to-brand-violet/25 px-5 text-sm font-medium text-foreground shadow-[0_0_28px_-10px_var(--brand-pink)] transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_34px_-6px_var(--brand-pink)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("home");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      let current = "home";
      for (const link of navLinks) {
        const el = document.getElementById(link.hash);
        if (el && el.getBoundingClientRect().top <= 160) current = link.hash;
      }
      setSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    desktop.addEventListener("change", close);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={cn(
            "relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 transition-[background-color,backdrop-filter,border-color] duration-500 sm:px-8 lg:h-[4.5rem]",
            scrolled || open
              ? "border-b border-border bg-background/70 backdrop-blur-xl"
              : "border-b border-transparent",
          )}
        >
          <motion.div
            aria-hidden
            style={{ scaleX: scrollYProgress }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-linear-to-r from-brand-orange via-brand-pink to-brand-violet"
          />
          <Logo />

          <nav aria-label="Menu utama" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.hash}>
                  <Link
                    to="/"
                    hash={link.hash}
                    {...(section === link.hash ? { "aria-current": "location" as const } : {})}
                    className={cn(
                      "relative block rounded-full px-4 py-2 text-sm transition-colors duration-300 hover:text-foreground focus-visible:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                      section === link.hash ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {section === link.hash && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-accent"
                        transition={{ type: "spring", stiffness: 340, damping: 32 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {contactHref ? (
              <a
                href={contactHref}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(ctaClass, "hidden sm:inline-flex")}
              >
                Konsultasi Dulu
              </a>
            ) : null}
            <button
              type="button"
              aria-label={open ? "Tutup menu" : "Buka menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="relative inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
            >
              <span className={cn("absolute h-0.5 w-5 rounded-full bg-current transition-transform duration-300", open ? "rotate-45" : "-translate-y-1.5")} />
              <span className={cn("absolute h-0.5 w-5 rounded-full bg-current transition-transform duration-300", open ? "-rotate-45" : "translate-y-1.5")} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-menu"
              aria-label="Menu seluler"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease }}
              className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-background/95 px-5 pb-6 pt-3 backdrop-blur-xl lg:hidden"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.hash}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, ease, delay: 0.05 + 0.04 * i }}
                  >
                    <Link
                      to="/"
                      hash={link.hash}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex min-h-12 items-center rounded-xl px-4 text-base transition-colors hover:bg-accent hover:text-foreground",
                        section === link.hash ? "bg-accent text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
                {contactHref ? (
                  <li className="pt-3">
                    <a
                      href={contactHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className={cn(ctaClass, "w-full")}
                    >
                      Konsultasi Dulu
                    </a>
                  </li>
                ) : null}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
