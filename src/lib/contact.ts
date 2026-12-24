import { z } from "zod";

import { contact } from "@/config/site";

const noControlChars = (value: string) => !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value);

// "Let's Build Something" form: three fields only. Nothing is stored or emailed;
// the validated message opens in the visitor's WhatsApp.
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100).refine(noControlChars),
  email: z.string().trim().email().max(255),
  description: z.string().trim().min(2).max(2000).refine(noControlChars),
});
export type ContactInput = z.infer<typeof contactSchema>;

export function buildContactUrl(input: ContactInput, language: "id" | "en") {
  const data = contactSchema.parse(input);
  const message =
    language === "id"
      ? `Halo EasyCraft, saya ingin berkonsultasi tentang website.\n\nNama Lengkap: ${data.name}\nEmail: ${data.email}\n\nDeskripsi Proyek:\n${data.description}`
      : `Hello EasyCraft, I would like to discuss a website.\n\nFull Name: ${data.name}\nEmail Address: ${data.email}\n\nProject Description:\n${data.description}`;
  return `${contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
