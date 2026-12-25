import { CheckCircle2, Loader2, Send, TriangleAlert } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contact } from "@/config/site";
import {
  contactSchema,
  isEmailJsConfigured,
  sendContactEmail,
  serviceInterests,
  type ContactInput,
} from "@/lib/emailjs";

type Status = "idle" | "loading" | "sent" | "not-configured" | "error";
type Errors = Partial<Record<keyof ContactInput, string>>;

const empty = { name: "", email: "", subject: "", message: "" };
const fieldClass =
  "border-white/15 bg-white/5 placeholder:text-subtle-foreground focus-visible:border-brand-pink/60 focus-visible:ring-brand-pink/30";

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");
  const set = (key: keyof typeof empty) => (v: string) => setValues((s) => ({ ...s, [key]: v }));

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (status === "loading") return;
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactInput;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setStatus("idle");
      return;
    }
    setErrors({});
    setStatus("loading");
    const result = await sendContactEmail(parsed.data);
    if (result.status === "sent") {
      setStatus("sent");
      setValues(empty);
    } else if (result.status === "not-configured") {
      setStatus("not-configured");
    } else {
      setErrorText(result.message);
      setStatus("error");
    }
  }

  const err = (k: keyof ContactInput) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `contact-${k}-error` } : {});
  const errMsg = (k: keyof ContactInput) =>
    errors[k] ? (
      <p id={`contact-${k}-error`} role="alert" className="text-sm text-destructive">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={submit} className="space-y-5 text-left" aria-busy={status === "loading"}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name">Nama</Label>
          <Input id="contact-name" required maxLength={100} autoComplete="name" placeholder="Nama lengkap Anda" value={values.name} onChange={(e) => set("name")(e.target.value)} className={`h-12 rounded-2xl ${fieldClass}`} {...err("name")} />
          {errMsg("name")}
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input id="contact-email" type="email" required maxLength={255} autoComplete="email" placeholder="anda@email.com" value={values.email} onChange={(e) => set("email")(e.target.value)} className={`h-12 rounded-2xl ${fieldClass}`} {...err("email")} />
          {errMsg("email")}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-subject">Layanan yang diminati</Label>
        <select
          id="contact-subject"
          required
          value={values.subject}
          onChange={(e) => set("subject")(e.target.value)}
          className={`h-12 w-full rounded-2xl border px-3 text-sm text-foreground outline-hidden focus-visible:ring-2 ${fieldClass} ${values.subject ? "" : "text-subtle-foreground"}`}
          {...err("subject")}
        >
          <option value="" disabled className="bg-card">Pilih layanan</option>
          {serviceInterests.map((s) => (
            <option key={s} value={s} className="bg-card text-foreground">{s}</option>
          ))}
        </select>
        {errMsg("subject")}
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-message">Pesan</Label>
        <Textarea id="contact-message" required rows={5} maxLength={2000} placeholder="Ceritakan singkat bisnis Anda dan website yang dibutuhkan." value={values.message} onChange={(e) => set("message")(e.target.value)} className={`resize-y rounded-2xl ${fieldClass}`} {...err("message")} />
        {errMsg("message")}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-sheen group relative inline-flex min-h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-linear-to-r from-brand-violet/80 via-brand-pink/70 to-brand-orange/60 px-6 text-sm font-semibold text-white shadow-[0_0_36px_-10px_var(--brand-pink)] transition-[transform,opacity] duration-300 hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {status === "loading" ? <Loader2 aria-hidden className="size-4 animate-spin" /> : <Send aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />}
        {status === "loading" ? "Mengirim…" : "Kirim Pesan"}
      </button>

      <div aria-live="polite" className="min-h-0">
        {status === "sent" && (
          <p className="flex items-start gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-200">
            <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0" />
            Pesan terkirim. Terima kasih, kami akan balas lewat email Anda.
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="flex items-start gap-2 rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
            <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
            {errorText}
          </p>
        )}
        {status === "not-configured" && (
          <p role="alert" className="flex items-start gap-2 rounded-2xl border border-brand-orange/40 bg-brand-orange/10 p-4 text-sm text-brand-orange">
            <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
            <span>
              Form email belum aktif, jadi pesan ini belum terkirim.
              {contact.whatsappUrl ? (
                <>
                  {" "}Silakan hubungi kami lewat{" "}
                  <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">WhatsApp</a>.
                </>
              ) : null}
            </span>
          </p>
        )}
      </div>
      {!isEmailJsConfigured() && status === "idle" ? (
        <p className="sr-only">Form email belum dikonfigurasi.</p>
      ) : null}
    </form>
  );
}
