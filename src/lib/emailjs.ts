import { z } from "zod";

// Konfigurasi EmailJS terpusat. Nilai dibaca dari variabel env Vite (lihat .env.example).
// Pengiriman memakai REST API EmailJS lewat fetch, jadi tanpa dependensi tambahan.

const env = import.meta.env as Record<string, string | undefined>;

export const emailjsConfig = {
  serviceId: (env["VITE_EMAILJS_SERVICE_ID"] ?? "").trim(),
  templateId: (env["VITE_EMAILJS_TEMPLATE_ID"] ?? "").trim(),
  publicKey: (env["VITE_EMAILJS_PUBLIC_KEY"] ?? "").trim(),
  endpoint: "https://api.emailjs.com/api/v1.0/email/send",
};

export function isEmailJsConfigured(config = emailjsConfig): boolean {
  return Boolean(config.serviceId && config.templateId && config.publicKey);
}

export const serviceInterests = [
  "Website Bisnis",
  "Toko Online",
  "Landing Page",
  "Belum tahu, mau konsultasi dulu",
] as const;

const noControlChars = (value: string) =>
  !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value);

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 huruf.").max(100).refine(noControlChars),
  email: z.string().trim().email("Masukkan email yang valid.").max(255),
  subject: z.enum(serviceInterests, { message: "Pilih salah satu layanan." }),
  message: z.string().trim().min(10, "Pesan minimal 10 karakter.").max(2000).refine(noControlChars),
});
export type ContactInput = z.infer<typeof contactSchema>;

export type SendResult =
  | { status: "sent" }
  | { status: "not-configured" }
  | { status: "error"; message: string };

// Variabel template yang dikirim: {{from_name}}, {{from_email}}, {{subject}}, {{message}}.
export async function sendContactEmail(
  input: ContactInput,
  config = emailjsConfig,
  fetcher: typeof fetch = fetch,
): Promise<SendResult> {
  if (!isEmailJsConfigured(config)) return { status: "not-configured" };
  const data = contactSchema.parse(input);
  try {
    const response = await fetcher(config.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: config.serviceId,
        template_id: config.templateId,
        user_id: config.publicKey,
        template_params: {
          from_name: data.name,
          from_email: data.email,
          reply_to: data.email,
          subject: data.subject,
          message: data.message,
        },
      }),
    });
    if (!response.ok) {
      return { status: "error", message: "Pesan belum terkirim. Coba lagi sebentar lagi." };
    }
    return { status: "sent" };
  } catch {
    return { status: "error", message: "Koneksi bermasalah. Periksa internet Anda lalu coba lagi." };
  }
}
