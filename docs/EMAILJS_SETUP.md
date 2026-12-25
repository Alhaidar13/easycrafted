# Cara Menyambungkan EmailJS (Manual)

Form kontak KrafNifo sudah siap. Yang perlu Anda lakukan hanya membuat akun EmailJS dan mengisi tiga nilai di file `.env`.
Selama nilai itu kosong, form **tidak akan mengirim apa pun** dan akan jujur menampilkan bahwa email belum aktif.

## 1. Buat akun dan layanan email
1. Daftar di <https://www.emailjs.com/>.
2. Buka **Email Services** > **Add New Service**, pilih penyedia email Anda (misalnya Gmail), lalu sambungkan.
3. Catat **Service ID** (contoh: `service_xxxxxxx`).

## 2. Buat template email
1. Buka **Email Templates** > **Create New Template**.
2. Isi template dengan variabel berikut (nama harus persis sama):

| Variabel | Isi |
| --- | --- |
| `{{from_name}}` | Nama pengirim |
| `{{from_email}}` | Email pengirim |
| `{{subject}}` | Layanan yang diminati |
| `{{message}}` | Isi pesan |
| `{{reply_to}}` | Email pengirim (untuk tombol balas) |

Contoh isi:

```
Subjek: Pesan baru dari {{from_name}}: {{subject}}

Nama   : {{from_name}}
Email  : {{from_email}}
Layanan: {{subject}}

{{message}}
```

3. Di kolom **To Email**, isi alamat email yang ingin menerima pesan. Di **Reply To**, isi `{{reply_to}}`.
4. Simpan dan catat **Template ID** (contoh: `template_xxxxxxx`).

## 3. Ambil Public Key
Buka **Account** > **General**, salin **Public Key**.

## 4. Isi file `.env`
Salin `.env.example` menjadi `.env` di folder utama proyek, lalu isi:

```
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxx
```

File `.env` sudah masuk `.gitignore`, jadi tidak ikut ke GitHub.
Jalankan ulang `npm run dev` atau `npm run build` setelah mengubah `.env`.

## 5. Saat deploy
Isi tiga variabel yang sama di pengaturan environment tempat Anda deploy (misalnya Lovable atau Cloudflare), lalu build ulang.
Variabel berawalan `VITE_` ikut tertanam di sisi browser. Itu normal untuk EmailJS: Public Key memang dirancang untuk dipakai di browser.

## 6. Keamanan (disarankan)
Di dashboard EmailJS, buka **Account** > **Security** dan batasi domain yang boleh memakai Public Key Anda ke domain website KrafNifo. Aktifkan juga batas kirim per hari agar terhindar dari spam.

## 7. Cara mengetes
1. Buka bagian **Kontak** di website.
2. Isi semua kolom lalu tekan **Kirim Pesan**.
3. Hasil yang mungkin:
   - **"Pesan terkirim"**: berhasil, cek kotak masuk Anda.
   - **"Form email belum aktif..."**: nilai `.env` masih kosong atau belum dimuat. Cek langkah 4.
   - **Pesan gagal terkirim**: periksa Service ID, Template ID, Public Key, dan pembatasan domain.

## File terkait
- `src/lib/emailjs.ts`: konfigurasi dan fungsi kirim.
- `src/components/home/ContactForm.tsx`: tampilan form dan status.
