// Data testimoni. Isi HANYA dengan testimoni asli yang sudah mendapat izin tayang.
// Siapkan sampai 12 entri: 6 pertama tampil di baris atas, 6 berikutnya di baris bawah.
// Foto: taruh di public/images/testimonials/ lalu isi `photo`, mis. "/images/testimonials/nama.webp".
// Jika `photo` kosong, kartu menampilkan inisial nama.

export type Testimonial = {
  name: string;
  profession: string;
  quote: string;
  photo?: string;
};

export const testimonials: Testimonial[] = [];
