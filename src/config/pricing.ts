import { contact } from "@/config/site";

// Satu sumber data harga KrafNifo: jadwal, deteksi periode, format rupiah, isi paket,
// dan pesan WhatsApp. Komponen tidak menyimpan harga sendiri. Ubah teks/isi paket di file ini.

export type PackageId = "starter" | "business" | "commerce";
export type PeriodId = "jan-apr" | "may-sep" | "oct-dec";

export const packageOrder: PackageId[] = ["starter", "business", "commerce"];

type Period = {
  id: PeriodId;
  // Rentang bulan inklusif, 1 = Januari.
  startMonth: number;
  endMonth: number;
  prices: Record<PackageId, number>;
};

// Berulang setiap tahun kalender.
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

// Bonus yang ikut di semua paket (dari penawaran KrafNifo sebelumnya).
export const sharedBonuses = [
  "Konsultasi awal gratis",
  "Pengaturan SEO dasar",
  "Optimasi tampilan responsif",
  "Bantuan saat peluncuran",
] as const;

export const pricingText = {
  sectionLabel: "Harga",
  headingLead: "Pilih paket yang pas untuk",
  headingAccent: "bisnis Anda.",
  sectionText:
    "Harga mengikuti periode yang sedang berjalan dan berubah otomatis saat periode berganti.",
  periodPrefix: "Periode",
  priceSuffix: "/ periode ini",
  previousPriceLabel: "Periode sebelumnya",
  cta: "Pesan Sekarang",
  contentsTitle: "Isi Paket",
  bonusTitle: "Ada di Semua Paket",
  periods: {
    "jan-apr": "Januari–April",
    "may-sep": "Mei–September",
    "oct-dec": "Oktober–Desember",
  },
  packages: {
    starter: {
      tier: "Starter Plan",
      name: "Landing Page",
      description:
        "Untuk promosi yang fokus: kampanye produk atau halaman yang mengajak calon pelanggan menghubungi Anda.",
      features: [
        "Tata letak fokus pada konversi",
        "Ajakan bertindak yang jelas",
        "Desain siap untuk kampanye",
      ],
    },
    business: {
      tier: "Creator Plan",
      name: "Company Profile",
      description:
        "Untuk bisnis yang butuh wajah online profesional: info perusahaan, layanan, dan portofolio dalam satu website.",
      features: [
        "Profil bisnis yang modern",
        "Informasi perusahaan dan deskripsi layanan",
        "Presentasi portofolio",
        "Tata letak responsif",
        "Integrasi kontak dan WhatsApp",
      ],
    },
    commerce: {
      tier: "Enterprise Plan",
      name: "E-Commerce",
      description:
        "Untuk bisnis yang ingin jualan online: katalog, keranjang, checkout, sampai payment gateway.",
      features: [
        "Etalase dan katalog produk",
        "Halaman detail produk",
        "Keranjang belanja",
        "Checkout yang sederhana",
        "Integrasi payment gateway",
      ],
    },
  },
  whatsappMessage: (pkg: string, price: string, period: string) =>
    `Halo KrafNifo, saya ingin memesan paket ${pkg} dengan harga ${price} (periode ${period}).`,
} as const;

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

export function periodLabel(period: PeriodRef): string {
  return `${pricingText.periods[period.id]} ${period.year}`;
}

export type PackageOffer = {
  id: PackageId;
  tier: string;
  name: string;
  description: string;
  features: readonly string[];
  price: string;
  previousPrice: string;
  // Tautan WhatsApp berisi paket dan harga yang persis tampil; null bila belum ada kanal.
  orderHref: string | null;
};

// Semua yang tampil dan terkirim dari satu tanggal, supaya tidak pernah berbeda.
export function getPackageOffers(date: Date): PackageOffer[] {
  const { current, previous } = getPricing(date);
  return packageOrder.map((id) => {
    const pkg = pricingText.packages[id];
    const price = formatRupiah(current.prices[id]);
    const message = pricingText.whatsappMessage(
      `${pkg.tier} — ${pkg.name}`,
      price,
      periodLabel(current),
    );
    return {
      id,
      tier: pkg.tier,
      name: pkg.name,
      description: pkg.description,
      features: pkg.features,
      price,
      previousPrice: formatRupiah(previous.prices[id]),
      orderHref: contact.whatsappUrl
        ? `${contact.whatsappUrl}?text=${encodeURIComponent(message)}`
        : null,
    };
  });
}
