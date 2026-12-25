import { useEffect, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { MessageCircle } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { PackageOffer } from "@/config/pricing";
import { bookingSchema } from "@/lib/booking";
import { createBookingLink } from "@/lib/booking.functions";
const fields = [
  { key: "name", label: "Nama Lengkap", type: "text", max: 100, auto: "name" },
  { key: "email", label: "Alamat Email", type: "email", max: 255, auto: "email" },
  { key: "phone", label: "Nomor Telepon", type: "tel", max: 30, auto: "tel" },
  { key: "description", label: "Kebutuhan Website", type: "textarea", max: 2000, auto: "off" },
] as const;
export function BookingModal({ offer, open, onOpenChange, refreshPrices }: { offer: PackageOffer | undefined; open: boolean; onOpenChange: (open: boolean) => void; refreshPrices: () => void }) {
  const submitBooking = useServerFn(createBookingLink);
  const [values, setValues] = useState({ name: "", email: "", phone: "", description: "" });
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => { if (!open) { setValues({ name: "", email: "", phone: "", description: "" }); setErrors({}); setNotice(""); } }, [open]);
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!offer || busy) return;
    const parsed = bookingSchema.safeParse({ ...values, packageId: offer.id, displayedPrice: offer.price });
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map(issue => [String(issue.path[0]), true])));
      setNotice(""); return;
    }
    setErrors({}); setBusy(true); setNotice("");
    try {
      const result = await submitBooking({ data: parsed.data });
      if (result.status === "price-changed") {
        refreshPrices(); setNotice("Harga sudah diperbarui. Cek harga terbaru lalu kirim lagi.");
      } else { window.location.assign(result.url); }
    } catch { setNotice("WhatsApp belum bisa dibuka. Coba lagi ya."); }
    finally { setBusy(false); }
  }
  return <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="z-[60] max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-3xl border-white/15 bg-card p-6 sm:p-8">
      <DialogHeader>
        <DialogTitle className="pr-6 font-display text-2xl font-bold">Pesan Website Anda</DialogTitle>
        <DialogDescription>Isi data singkat, lalu lanjut ke WhatsApp untuk mengirim pesanan.</DialogDescription>
      </DialogHeader>
      {offer && <div className="rounded-2xl border border-primary/30 bg-primary/10 p-4" data-testid="selected-package">
        <p className="text-sm font-semibold text-primary">{offer.tier} — {offer.name}</p>
        <p className="mt-1 font-display text-3xl font-bold" data-testid="booking-price">{offer.price}</p>
      </div>}
      <form noValidate onSubmit={submit} className="space-y-4">
        {fields.map(field => <div key={field.key} className="space-y-2">
          <Label htmlFor={`booking-${field.key}`}>{field.label} <span aria-hidden className="text-primary">*</span></Label>
          {field.type === "textarea" ? <Textarea id={`booking-${field.key}`} required maxLength={field.max} rows={4} value={values[field.key]} onChange={e => setValues(v => ({ ...v, [field.key]: e.target.value }))} aria-invalid={!!errors[field.key]} aria-describedby={errors[field.key] ? `error-${field.key}` : undefined} className="resize-y bg-background/50" /> : <Input id={`booking-${field.key}`} required type={field.type} autoComplete={field.auto} maxLength={field.max} value={values[field.key]} onChange={e => setValues(v => ({ ...v, [field.key]: e.target.value }))} aria-invalid={!!errors[field.key]} aria-describedby={errors[field.key] ? `error-${field.key}` : undefined} className="h-11 bg-background/50" />}
          {errors[field.key] && <p id={`error-${field.key}`} className="text-sm text-destructive" role="alert">{field.key === "email" ? "Masukkan email yang valid." : field.key === "phone" ? "Masukkan nomor telepon yang valid (7–15 digit)." : "Wajib diisi, minimal 2 karakter."}</p>}
        </div>)}
        {notice && <p role="alert" className="text-sm text-destructive">{notice}</p>}
        <Button type="submit" disabled={busy} className="w-full"><MessageCircle aria-hidden />{busy ? "Menyiapkan…" : "Lanjut ke WhatsApp"}</Button>
        <p className="text-center text-xs text-muted-foreground">Tidak ada yang terkirim otomatis. Tekan Kirim di WhatsApp untuk menyelesaikan.</p>
      </form>
    </DialogContent>
  </Dialog>;
}
