import { z } from "zod";
import { getPackageOffers, getPricing, periodLabel } from "@/config/pricing";
import { contact } from "@/config/site";
const safeText = (max: number) => z.string().trim().min(2).max(max).refine(value => !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value));
export const bookingSchema = z.object({
  name: safeText(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(7).max(30).regex(/^\+?[\d\s().-]+$/).refine(value => { const digits = value.replace(/\D/g, ""); return digits.length >= 7 && digits.length <= 15; }),
  description: safeText(2000),
  packageId: z.enum(["starter", "business", "commerce"]),
  language: z.enum(["id", "en"]),
  displayedPrice: z.string().regex(/^Rp\d{1,3}(\.\d{3})*$/),
});
export type BookingInput = z.infer<typeof bookingSchema>;
export function prepareBooking(input: BookingInput, now = new Date()) {
  const data = bookingSchema.parse(input);
  const offer = getPackageOffers(now, data.language).find(pkg => pkg.id === data.packageId);
  if (!offer) throw new Error("Unknown package");
  if (offer.price !== data.displayedPrice) return { status: "price-changed" as const, price: offer.price };
  const period = periodLabel(getPricing(now).current, data.language);
  const message = data.language === "id"
    ? `Halo EasyCraft, saya ingin memesan website.\n\nNama Lengkap: ${data.name}\nEmail: ${data.email}\nNomor Telepon: ${data.phone}\nPaket: ${offer.tier} — ${offer.name}\nHarga: ${offer.price}\nPeriode: ${period}\n\nKebutuhan Website / Deskripsi Proyek:\n${data.description}`
    : `Hello EasyCraft, I would like to book a website.\n\nFull Name: ${data.name}\nEmail Address: ${data.email}\nPhone Number: ${data.phone}\nPackage: ${offer.tier} — ${offer.name}\nPrice: ${offer.price}\nPeriod: ${period}\n\nWebsite Requirements / Project Description:\n${data.description}`;
  return { status: "ready" as const, url: `${contact.whatsappUrl}?text=${encodeURIComponent(message)}` };
}
