import { Link } from "@tanstack/react-router";
import { AnimatePresence, MotionConfig, motion, useScroll } from "motion/react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { navLinks } from "@/config/site";
import { cn } from "@/lib/utils";

import { Logo } from "./Logo";
import { useLanguage } from "./LanguageProvider";

const ease = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [section, setSection] = useState<string | null>(null);
  const [pastHero, setPastHero] = useState(false);
  const { scrollYProgress } = useScroll();

  // The link whose section sits in the middle of the screen; Home while still at the top.
  const active = section ?? (pastHero ? null : "home");
  const isActive = (hash?: string) => active === (hash ?? "home");

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      setPastHero(window.scrollY > window.innerHeight * 0.6);
      let current = "home";
      for (const link of navLinks) {
        const element = document.getElementById(link.hash ?? "home");
        if (element && element.getBoundingClientRect().top <= 150) current = element.id;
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
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    desktop.addEventListener("change", close);
    window.addEventListener("keydown", onKey);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <header
        data-testid={ready ? "navbar-ready" : "navbar-loading"}
        className={cn(
          "fixed inset-x-0 top-0 z-50 px-3 transition-[padding] duration-300 sm:px-6",
          scrolled ? "pt-2" : "pt-4",
        )}
      >
        <div
          className={cn(
            "mx-auto max-w-6xl overflow-hidden rounded-2xl border border-border backdrop-blur-xl transition-[background-color,box-shadow,border-color,backdrop-filter] duration-700 ease-out",
            scrolled || open
              ? "border-foreground/15 bg-background/70 shadow-2xl shadow-background/70 backdrop-saturate-150"
              : "bg-background/40",
          )}
        >
          <div
            className={cn(
              "relative flex items-center justify-between gap-4 pl-5 pr-3 transition-[height] duration-500 ease-out sm:pr-4",
              scrolled ? "h-14" : "h-16",
            )}
          >
            <motion.div
              aria-hidden
              style={{ scaleX: scrollYProgress }}
              className="glow-line pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left"
            />
            <Logo />

            <nav aria-label={t("Main")} className="hidden lg:block">
              <ul className="flex items-center gap-1" onMouseLeave={() => setHovered(null)}>
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to="/"
                      {...(link.hash ? { hash: link.hash } : {})}
                      onMouseEnter={() => setHovered(link.label)}
                      onFocus={() => setHovered(link.label)}
                      onBlur={() => setHovered(null)}
                      {...(isActive(link.hash) ? { "data-current": "true" } : {})}
                      activeOptions={{ includeHash: true }}
                      hashScrollIntoView={{ behavior: "smooth", block: "start" }}
                      className={cn(
                        "relative block rounded-full px-4 py-2 font-display text-sm font-medium transition-colors duration-300 hover:text-foreground focus-visible:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                        isActive(link.hash) ? "text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {(hovered === link.label || (hovered === null && isActive(link.hash))) && (
                        <>
                          <motion.span
                            layoutId="nav-pill"
                            className="absolute inset-0 rounded-full bg-accent"
                            transition={{ type: "spring", stiffness: 320, damping: 32 }}
                          />
                          <motion.span
                            layoutId="nav-indicator"
                            className="absolute inset-x-4 bottom-1 h-0.5 rounded-full bg-linear-to-r from-primary to-brand-blue shadow-[0_0_12px_var(--primary)]"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          />
                        </>
                      )}
                      <span className="relative">{t(link.label)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <div className="flex shrink-0 items-center text-xs" aria-label={language === "id" ? "Bahasa" : "Language"}>
                <button type="button" onClick={() => setLanguage("id")} aria-pressed={language === "id"} className={cn("min-h-11 px-2 focus-visible:outline-2 focus-visible:outline-ring", language === "id" ? "font-semibold text-foreground" : "text-muted-foreground")}>ID</button>
                <span aria-hidden className="text-subtle-foreground">|</span>
                <button type="button" onClick={() => setLanguage("en")} aria-pressed={language === "en"} className={cn("min-h-11 px-2 focus-visible:outline-2 focus-visible:outline-ring", language === "en" ? "font-semibold text-foreground" : "text-muted-foreground")}>EN</button>
              </div>
              <Button asChild className="hidden sm:inline-flex">
                <Link to="/" hash="contact">
                  {t("Let's Talk")}
                </Link>
              </Button>
              <button
                type="button"
                aria-label={t(open ? "Close menu" : "Open menu")}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((value) => !value)}
                className="relative inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
              >
                <span
                  className={cn(
                    "absolute h-0.5 w-5 rounded-full bg-current transition-transform duration-300",
                    open ? "rotate-45" : "-translate-y-1.5",
                  )}
                />
                <span
                  className={cn(
                    "absolute h-0.5 w-5 rounded-full bg-current transition-transform duration-300",
                    open ? "-rotate-45" : "translate-y-1.5",
                  )}
                />
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {open && (
              <motion.nav
                id="mobile-menu"
                aria-label={t("Mobile")}
                initial={{ gridTemplateRows: "0fr", opacity: 0 }}
                animate={{ gridTemplateRows: "1fr", opacity: 1 }}
                exit={{ gridTemplateRows: "0fr", opacity: 0 }}
                transition={{ duration: 0.45, ease }}
                className="grid overflow-hidden lg:hidden"
              >
                {/* Grid rows, not height "auto": measuring "auto" makes motion reset the
                    scroll position, which cancels the scroll a menu link just started. */}
                <ul className="flex min-h-0 flex-col gap-1 overflow-hidden border-t border-border px-3 py-4">
                  {navLinks.map((link, index) => (
                    <motion.li
                      key={link.label}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.45, ease, delay: 0.06 + 0.05 * index }}
                    >
                      <Link
                        to="/"
                        {...(link.hash ? { hash: link.hash } : {})}
                        onClick={() => setOpen(false)}
                        {...(isActive(link.hash) ? { "data-current": "true" } : {})}
                        activeOptions={{ includeHash: true }}
                          hashScrollIntoView={{ behavior: "smooth", block: "start" }}
                        className={cn(
                          "flex min-h-12 items-center rounded-xl px-4 font-display text-base font-medium transition-[background-color,color,padding] duration-300 ease-out hover:bg-accent hover:pl-5 hover:text-foreground",
                          isActive(link.hash)
                            ? "bg-accent text-foreground"
                            : "text-muted-foreground",
                        )}
                      >
                        {t(link.label)}
                      </Link>
                    </motion.li>
                  ))}
                  <li className="pt-3 sm:hidden">
                    <Button asChild className="w-full">
                      <Link to="/" hash="contact" onClick={() => setOpen(false)}>
                        {t("Let's Talk")}
                      </Link>
                    </Button>
                  </li>
                </ul>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </header>
    </MotionConfig>
  );
}
