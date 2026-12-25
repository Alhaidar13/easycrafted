// Manifest portofolio. Tepat empat proyek, masing-masing tepat tiga slide.
//
// Cara menambahkan screenshot asli (STEP 2):
//   taruh file di src/assets/portfolio/<id>/slide-1.<ext>, slide-2.<ext>, slide-3.<ext>
//   <id> = getinskills | housen | auretta-restaurant | qyvento, <ext> = webp | png | jpg | jpeg.
// File ditemukan otomatis saat build, jadi tidak perlu mengubah kode.
// Selama file belum ada, galeri menampilkan kartu netral bernama proyek, bukan gambar lain.

const found = import.meta.glob("/src/assets/portfolio/*/slide-*.{webp,png,jpg,jpeg}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

/** Alamat gambar asli bila sudah diunggah, selain itu null. */
export function resolveSlideImage(projectId: string, slideNumber: number): string | null {
  const prefix = `/src/assets/portfolio/${projectId}/slide-${slideNumber}.`;
  const key = Object.keys(found).find((path) => path.startsWith(prefix));
  return key ? (found[key] ?? null) : null;
}

export type PortfolioSlide = {
  /** Gambar asli, atau null bila belum diunggah. */
  src: string | null;
  alt: string;
};

export type PortfolioProject = {
  id: string;
  name: string;
  category: string;
  description: string;
  url: string;
  slides: [PortfolioSlide, PortfolioSlide, PortfolioSlide];
};

const slides = (id: string, name: string): PortfolioProject["slides"] => [
  { src: resolveSlideImage(id, 1), alt: `Tampilan halaman utama ${name}` },
  { src: resolveSlideImage(id, 2), alt: `Tampilan bagian isi ${name}` },
  { src: resolveSlideImage(id, 3), alt: `Tampilan bagian lain ${name}` },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "getinskills",
    name: "GetInSkills",
    category: "Kursus Online",
    description:
      "Website kursus online untuk belajar skill baru. Ada kelas dari para ahli, proyek langsung, dan jadwal belajar yang fleksibel.",
    url: "https://getinskills-onlinecourses.lovable.app/",
    slides: slides("getinskills", "GetInSkills"),
  },
  {
    id: "housen",
    name: "Housen",
    category: "Properti",
    description:
      "Website properti untuk vila, rumah, apartemen, dan penthouse. Pengunjung bisa mencari berdasarkan lokasi, tipe, dan harga dalam rupiah.",
    url: "https://housenproperties.lovable.app/",
    slides: slides("housen", "Housen"),
  },
  {
    id: "auretta-restaurant",
    name: "Auretta Restaurant",
    category: "Restoran",
    description:
      "Website restoran modern di Jakarta yang memperkenalkan suasana, menu, dan pengalaman makan di tempatnya.",
    url: "https://auretta-restaurant.lovable.app/",
    slides: slides("auretta-restaurant", "Auretta Restaurant"),
  },
  {
    id: "qyvento",
    name: "QYVENTO",
    category: "Toko Online",
    description:
      "Toko online untuk produk teknologi dan elektronik, dengan tampilan produk yang jelas dan mudah dijelajahi.",
    url: "https://3000-sbx-835f99a2003f997f8e2ed84c62d1fcbb.sandbox.westus2-prod.sspark.ai/",
    slides: slides("qyvento", "QYVENTO"),
  },
];
