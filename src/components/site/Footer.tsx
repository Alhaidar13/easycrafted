import { Link } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle } from "lucide-react";

import { brand, contact, contactHref, footerLinks, serviceLinks } from "@/config/site";

import { Logo } from "./Logo";

const linkClass = "text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground";
const headingClass = "text-sm font-medium text-foreground";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-border bg-background">
      <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/2 -z-10 h-80 w-[48rem] max-w-full -translate-x-1/2 rounded-full bg-brand-violet/15 blur-3xl" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 py-16 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr]">
          <div className="col-span-2 max-w-sm lg:col-span-1">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{brand.tagline}</p>
          </div>

          <nav aria-label="Navigasi footer">
            <h3 className={headingClass}>Navigasi</h3>
            <ul className="mt-5 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.hash}>
                  <Link to="/" hash={link.hash} className={linkClass}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Layanan">
            <h3 className={headingClass}>Layanan</h3>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link to="/" hash="services" className={linkClass}>{service}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-1">
            <h3 className={headingClass}>Hubungi Kami</h3>
            <p className="mt-5 text-sm text-muted-foreground">Ceritakan bisnis dan kebutuhan website Anda. Kami siap bantu.</p>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {contact.whatsappUrl ? (
                <li className="flex items-center gap-3">
                  <MessageCircle aria-hidden className="size-4 shrink-0 text-brand-pink" />
                  <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    WhatsApp {contact.whatsapp}
                  </a>
                </li>
              ) : null}
              {contact.email ? (
                <li className="flex items-center gap-3">
                  <Mail aria-hidden className="size-4 shrink-0 text-brand-pink" />
                  <a href={`mailto:${contact.email}`} className={`${linkClass} break-all`}>{contact.email}</a>
                </li>
              ) : null}
              <li className="flex items-center gap-3">
                <MapPin aria-hidden className="size-4 shrink-0 text-brand-pink" />
                <span>{contact.location}</span>
              </li>
            </ul>
            {contactHref ? (
              <a
                href={contactHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-11 items-center rounded-full border border-border bg-accent px-5 text-sm font-medium text-foreground transition-colors hover:bg-white/10 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                Konsultasi Dulu
              </a>
            ) : null}
          </div>
        </div>

        <div className="border-t border-border py-8 text-center sm:text-left">
          <p className="text-sm text-subtle-foreground">© {new Date().getFullYear()} KrafNifo. Hak cipta dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
