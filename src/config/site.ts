export type NavLink = { label: string; hash: string };

export const brand = {
  name: "KrafNifo",
  tagline: "Website yang rapi, cepat, dan siap dipakai jualan.",
};

export const navLinks: NavLink[] = [
  { label: "Beranda", hash: "home" },
  { label: "Tentang", hash: "about" },
  { label: "Layanan", hash: "services" },
  { label: "Harga", hash: "pricing" },
  { label: "Portofolio", hash: "portfolio" },
  { label: "Kontak", hash: "contact" },
];

export const footerLinks: NavLink[] = navLinks;

export const serviceLinks = ["Website Bisnis", "Toko Online", "Landing Page"];

// Hanya detail kontak asli yang ada di sini; kosongkan sampai pemilik memberi datanya.
export const contact = {
  email: "fikrialhaidar17@gmail.com",
  whatsapp: "0877-9789-0306",
  whatsappUrl: "https://wa.me/6287797890306",
  location: "Indonesia",
};

export const consultMessage =
  "Halo KrafNifo, saya ingin konsultasi dulu soal pembuatan website.";

// Tujuan tombol "Konsultasi Dulu": WhatsApp dengan pesan pembuka.
export const contactHref: string | null = contact.whatsappUrl
  ? `${contact.whatsappUrl}?text=${encodeURIComponent(consultMessage)}`
  : contact.email
    ? `mailto:${contact.email}`
    : null;
