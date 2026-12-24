import { contact, contactHref } from "@/config/site";

// Single source of truth for EasyCraft pricing: schedule, period detection, formatting and
// the WhatsApp order message. Components never hold a price of their own.

export type PackageId = "starter" | "business" | "commerce";
export type PeriodId = "jan-apr" | "may-sep" | "oct-dec";
export type Locale = "id" | "en";

export const packageOrder: PackageId[] = ["starter", "business", "commerce"];

type Period = {
  id: PeriodId;
  // Inclusive month range, 1 = January.
  startMonth: number;
  endMonth: number;
  prices: Record<PackageId, number>;
};

// Repeats every calendar year, oldest to newest within a year.
const periods = [
  {
    id: "jan-apr",
    startMonth: 1,
    endMonth: 4,
    prices: { starter: 599_000, business: 1_499_000, commerce: 1_699_000 },
  },
  {
    id: "may-sep",
    startMonth: 5,
    endMonth: 9,
    prices: { starter: 629_000, business: 1_740_000, commerce: 1_799_000 },
  },
  {
    id: "oct-dec",
    startMonth: 10,
    endMonth: 12,
    prices: { starter: 429_000, business: 1_100_000, commerce: 1_499_000 },
  },
] as const satisfies readonly Period[];

const [periodOne, periodTwo, periodThree] = periods;

// All pricing copy uses the shared language selection; prices remain identical in both languages.
export const pricingText = {
  id: {
    sectionLabel: "Harga",
    headingLead: "Pilih Paket yang Sesuai dengan",
    headingAccent: "Kebutuhan Bisnis Anda.",
    sectionText:
      "Harga mengikuti periode yang sedang berjalan dan diperbarui otomatis setiap pergantian periode.",
    periodPrefix: "Periode",
    currentPriceLabel: "Harga periode ini",
    previousPriceLabel: "Harga periode sebelumnya",
    cta: "Pesan Sekarang",
    periods: {
      "jan-apr": "Januari–April",
      "may-sep": "Mei–September",
      "oct-dec": "Oktober–Desember",
    },
    packages: {
      starter: {
        tier: "Starter",
        name: "Landing Page",
        description:
          "Untuk bisnis yang membutuhkan website promosi yang fokus, kampanye produk, atau halaman untuk menjaring calon pelanggan.",
      },
      business: {
        tier: "Business",
        name: "Company Profile",
        description:
          "Untuk bisnis yang membutuhkan identitas online profesional, informasi perusahaan, deskripsi layanan, dan presentasi portofolio.",
      },
      commerce: {
        tier: "Commerce",
        name: "E-Commerce",
        description:
          "Untuk bisnis yang ingin menjual produk secara online dengan katalog produk, detail produk, keranjang belanja, checkout, dan integrasi payment gateway.",
      },
    },
    whatsappMessage: (pkg: string, price: string, period: string) =>
      `Halo EasyCraft, saya ingin memesan paket ${pkg} dengan harga ${price} (periode ${period}).`,
  },
  en: {
    sectionLabel: "Pricing",
    headingLead: "Choose the Right Package for",
    headingAccent: "Your Business Needs.",
    sectionText: "Prices follow the current period and update automatically when a new period begins.",
    periodPrefix: "Period",
    currentPriceLabel: "Current period price",
    previousPriceLabel: "Previous period price",
    cta: "Book Now",
    periods: { "jan-apr": "January–April", "may-sep": "May–September", "oct-dec": "October–December" },
    packages: {
      starter: { tier: "Starter", name: "Landing Page", description: "For businesses that need a focused promotional website, product campaign, or page to attract potential customers." },
      business: { tier: "Business", name: "Company Profile", description: "For businesses that need a professional online identity, company information, service descriptions, and a portfolio presentation." },
      commerce: { tier: "Commerce", name: "E-Commerce", description: "For businesses that want to sell online with a product catalog, product details, shopping cart, checkout, and payment gateway integration." },
    },
    whatsappMessage: (pkg: string, price: string, period: string) => `Hello EasyCraft, I would like to book ${pkg} at ${price} (period ${period}).`,
  },
} as const satisfies Record<Locale, unknown>;

const jakartaParts = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Jakarta",
  year: "numeric",
  month: "numeric",
});

// Month (1-12) and year of an instant as seen in Jakarta.
export function getJakartaMonthYear(date: Date): { month: number; year: number } {
  let month = 1;
  let year = 1970;
  for (const part of jakartaParts.formatToParts(date)) {
    if (part.type === "month") month = Number(part.value);
    if (part.type === "year") year = Number(part.value);
  }
  return { month, year };
}

export type PeriodRef = { id: PeriodId; year: number; prices: Record<PackageId, number> };

function periodForMonth(month: number): Period {
  if (month <= periodOne.endMonth) return periodOne;
  if (month <= periodTwo.endMonth) return periodTwo;
  return periodThree;
}

// The active period and the one before it; January–April looks back to last year's October–December.
export function getPricing(date: Date): { current: PeriodRef; previous: PeriodRef } {
  const { month, year } = getJakartaMonthYear(date);
  const active = periodForMonth(month);
  const before =
    active.id === "jan-apr" ? periodThree : active.id === "may-sep" ? periodOne : periodTwo;
  return {
    current: { id: active.id, year, prices: active.prices },
    previous: {
      id: before.id,
      year: active.id === "jan-apr" ? year - 1 : year,
      prices: before.prices,
    },
  };
}

// 1499000 -> "Rp1.499.000"
export function formatRupiah(amount: number): string {
  return `Rp${String(Math.round(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

export function periodLabel(period: PeriodRef, locale: Locale = "id"): string {
  return `${pricingText[locale].periods[period.id]} ${period.year}`;
}

export type PackageOffer = {
  id: PackageId;
  tier: string;
  name: string;
  description: string;
  price: string;
  previousPrice: string;
  // WhatsApp link carrying this package and exactly the price shown; null when no channel is set.
  orderHref: string | null;
};

// Everything a pricing card shows and sends, derived from one date so the two cannot drift apart.
export function getPackageOffers(date: Date, locale: Locale = "id"): PackageOffer[] {
  const text = pricingText[locale];
  const { current, previous } = getPricing(date);
  return packageOrder.map((id) => {
    const pkg = text.packages[id];
    const price = formatRupiah(current.prices[id]);
    const message = text.whatsappMessage(
      `${pkg.tier} — ${pkg.name}`,
      price,
      periodLabel(current, locale),
    );
    return {
      id,
      tier: pkg.tier,
      name: pkg.name,
      description: pkg.description,
      price,
      previousPrice: formatRupiah(previous.prices[id]),
      orderHref: contact.whatsappUrl
        ? `${contact.whatsappUrl}?text=${encodeURIComponent(message)}`
        : contactHref,
    };
  });
}
