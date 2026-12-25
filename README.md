# KrafNifo

Website jasa pembuatan website. Hasil redesain total dari proyek EasyCraft, dengan tema gelap sinematik, efek kaca, dan cahaya ungu/pink/oranye.

## Stack
TanStack Start + React 19 + Tailwind v4 + Motion. Framework asli dipertahankan (target deploy Lovable/Cloudflare Worker).

## Struktur halaman
Navbar > Hero > Tentang > Layanan > Kenapa KrafNifo > Harga > Portofolio > Testimoni > Kontak > CTA Akhir > Footer.
Tombol WhatsApp melayang dan CTA "Konsultasi Dulu" tetap ada.

## Yang perlu Anda isi sendiri
| Hal | Lokasi |
| --- | --- |
| Harga, isi paket, bonus | `src/config/pricing.ts` |
| Screenshot portofolio (4 proyek x 3 slide) | `src/assets/portfolio/<id>/slide-N.webp` (lihat README di folder itu) |
| Daftar proyek, deskripsi, URL | `src/config/portfolio.ts` |
| Testimoni asli (maks. 12) dan foto | `src/config/testimonials.ts`, `public/images/testimonials/` |
| EmailJS | `.env` (lihat `docs/EMAILJS_SETUP.md`) |
| Nomor WhatsApp, email | `src/config/site.ts` |

Bagian **Testimoni tidak tampil** sampai `testimonials.ts` diisi testimoni asli. Galeri portofolio menampilkan kartu netral bernama proyek sampai screenshot diunggah.

## Perintah
```
npm install --legacy-peer-deps
npm run dev
npm run build
npm test
```

## Catatan
- Harga mengikuti jadwal periode (zona waktu Jakarta) dan tervalidasi ulang saat pemesanan.
- Seni abstrak kartu harga ada di `public/images/pricing/` (ilustrasi dekoratif, bukan karya portofolio).
- Animasi menghormati `prefers-reduced-motion`.

## Status STEP 2
- 12 screenshot asli (dari `Preview Slider.docx`) ada di `src/assets/portfolio/{getinskills,housen,auretta-restaurant,qyvento}/slide-1..3.webp`.
- Galeri detail: 3 slide per proyek, tombol prev/next, indikator, geser (swipe) di mobile, tombol Preview Website membuka tab baru.
- Testimoni: bagian disembunyikan sampai `src/config/testimonials.ts` diisi testimoni asli (maks. 12).
- EmailJS: manual, lihat `docs/EMAILJS_SETUP.md`. Tanpa kredensial form jujur menyatakan email belum aktif.
- Build menghasilkan `.output/` (Nitro, target Cloudflare Worker), bukan `dist`. Preview lokal: `npx wrangler dev -c .output/server/wrangler.json`.
