export type NavLink = { label: string; hash?: string };

export const navLinks: NavLink[] = [
  { label: "Home", hash: "home" },
  { label: "Services", hash: "services" },
  { label: "Pricing", hash: "pricing" },
  { label: "Portfolio", hash: "portfolio" },
  { label: "About", hash: "about" },
];

export const footerLinks: NavLink[] = [
  { label: "Home", hash: "home" },
  { label: "About", hash: "about" },
  { label: "Services", hash: "services" },
  { label: "Pricing", hash: "pricing" },
  { label: "Portfolio", hash: "portfolio" },
  { label: "Contact", hash: "contact" },
];

export const serviceLinks = ["Business Website", "E-Commerce Website", "Landing Page"];

// Only real contact details go here; leave a field empty until the owner provides it.
export const contact = {
  email: "fikrialhaidar17@gmail.com",
  whatsapp: "0877-9789-0306",
  whatsappUrl: "https://wa.me/6287797890306",
  location: "Indonesia",
};

// Where "Start Your Project" style buttons lead once a real channel is set.
export const contactHref: string | null =
  contact.whatsappUrl || (contact.email ? `mailto:${contact.email}` : null);
