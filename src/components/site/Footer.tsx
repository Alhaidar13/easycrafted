import { useLanguage } from "@/components/site/LanguageProvider";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { contact, contactHref, footerLinks, serviceLinks } from "@/config/site";

import { Logo } from "./Logo";

const linkClass =
  "text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground";
const headingClass = "font-display text-sm font-semibold tracking-wide text-foreground";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer
      id="contact"
      className="relative isolate overflow-hidden border-t border-border bg-surface/60"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 -z-10 size-80 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 right-0 -z-10 size-96 rounded-full bg-brand-blue/10 blur-3xl"
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 py-16 lg:grid-cols-[1.5fr_1fr_1.2fr_1.4fr]">
          <div className="col-span-2 max-w-sm lg:col-span-1">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{t("Delivering innovative, meaningful, and impactful digital experiences that help businesses grow and move forward.")}</p>
          </div>

          <nav aria-label={t("Footer navigation")}>
            <h3 className={headingClass}>{t("Navigation")}</h3>
            <ul className="mt-5 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link to="/" {...(link.hash ? { hash: link.hash } : {})} className={linkClass}>
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t("Services")}>
            <h3 className={headingClass}>{t("Services")}</h3>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link to="/" hash="services" className={linkClass}>
                    {t(service)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-1">
            <h3 className={headingClass}>{t("Get in Touch")}</h3>
            <p className="mt-5 text-sm text-muted-foreground">{t("Tell us about your business, your requirements, and your website goals.")}</p>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {contact.whatsappUrl ? (
                <li className="flex items-center gap-3">
                  <MessageCircle aria-hidden className="size-4 shrink-0 text-primary" />
                  <a
                    href={contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >{t("WhatsApp")} {contact.whatsapp}
                  </a>
                </li>
              ) : null}
              {contact.email ? (
                <li className="flex items-center gap-3">
                  <Mail aria-hidden className="size-4 shrink-0 text-primary" />
                  <a href={`mailto:${contact.email}`} className={linkClass}>
                    {contact.email}
                  </a>
                </li>
              ) : null}
              <li className="flex items-center gap-3">
                <MapPin aria-hidden className="size-4 shrink-0 text-primary" />
                <span>{contact.location}</span>
              </li>
            </ul>
            {contactHref ? (
              <Button asChild className="group mt-6">
                <Link to="/" hash="start">{t("Consult First")}<ArrowRight
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </Button>
            ) : (
              <p className="mt-6 text-sm text-subtle-foreground">{t("Our contact channel will be listed here soon.")}</p>
            )}
          </div>
        </div>

        <div className="border-t border-border py-8 text-center sm:text-left">
          <p className="text-sm text-subtle-foreground">
            © {new Date().getFullYear()} {t("EasyCraft. All rights reserved.")}</p>
        </div>
      </div>
    </footer>
  );
}
