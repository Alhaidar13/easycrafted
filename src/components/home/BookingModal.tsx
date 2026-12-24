import { useEffect, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { MessageCircle } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/site/LanguageProvider";
import type { PackageOffer } from "@/config/pricing";
import { bookingSchema } from "@/lib/booking";
import { createBookingLink } from "@/lib/booking.functions";
const fields = [
  { key: "name", label: "Full Name", type: "text", max: 100, auto: "name" },
  { key: "email", label: "Email Address", type: "email", max: 255, auto: "email" },
  { key: "phone", label: "Phone Number", type: "tel", max: 30, auto: "tel" },
  { key: "description", label: "Website Requirements / Project Description", type: "textarea", max: 2000, auto: "off" },
] as const;
export function BookingModal({ offer, open, onOpenChange, refreshPrices }: { offer: PackageOffer | undefined; open: boolean; onOpenChange: (open: boolean) => void; refreshPrices: () => void }) {
  const { t, language } = useLanguage();
  const submitBooking = useServerFn(createBookingLink);
  const [values, setValues] = useState({ name: "", email: "", phone: "", description: "" });
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => { if (!open) { setValues({ name: "", email: "", phone: "", description: "" }); setErrors({}); setNotice(""); } }, [open]);
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!offer || busy) return;
    const parsed = bookingSchema.safeParse({ ...values, packageId: offer.id, language, displayedPrice: offer.price });
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map(issue => [String(issue.path[0]), true])));
      setNotice(""); return;
    }
    setErrors({}); setBusy(true); setNotice("");
    try {
      const result = await submitBooking({ data: parsed.data });
      if (result.status === "price-changed") {
        refreshPrices(); setNotice("Prices have updated. Review the current price and submit again.");
      } else { window.location.assign(result.url); }
    } catch { setNotice("Could not open WhatsApp. Please try again."); }
    finally { setBusy(false); }
  }
  return <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="z-[60] max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-3xl border-border bg-card p-6 sm:p-8">
      <DialogHeader>
        <DialogTitle className="pr-6 font-display text-2xl font-bold">{t("Book Your Website")}</DialogTitle>
        <DialogDescription>{t("Tell us about your project. Continue to WhatsApp to send your request.")}</DialogDescription>
      </DialogHeader>
      {offer && <div className="rounded-2xl border border-primary/30 bg-primary/10 p-4" data-testid="selected-package">
        <p className="text-sm font-semibold text-primary">{offer.tier} — {offer.name}</p>
        <p className="mt-1 font-display text-3xl font-bold" data-testid="booking-price">{offer.price}</p>
      </div>}
      <form noValidate onSubmit={submit} className="space-y-4">
        {fields.map(field => <div key={field.key} className="space-y-2">
          <Label htmlFor={`booking-${field.key}`}>{t(field.label)} <span aria-hidden className="text-primary">*</span></Label>
          {field.type === "textarea" ? <Textarea id={`booking-${field.key}`} required maxLength={field.max} rows={4} value={values[field.key]} onChange={e => setValues(v => ({ ...v, [field.key]: e.target.value }))} aria-invalid={!!errors[field.key]} aria-describedby={errors[field.key] ? `error-${field.key}` : undefined} className="resize-y bg-background/50" /> : <Input id={`booking-${field.key}`} required type={field.type} autoComplete={field.auto} maxLength={field.max} value={values[field.key]} onChange={e => setValues(v => ({ ...v, [field.key]: e.target.value }))} aria-invalid={!!errors[field.key]} aria-describedby={errors[field.key] ? `error-${field.key}` : undefined} className="h-11 bg-background/50" />}
          {errors[field.key] && <p id={`error-${field.key}`} className="text-sm text-destructive" role="alert">{t(field.key === "email" ? "Enter a valid email address." : field.key === "phone" ? "Enter a valid phone number (7–15 digits)." : "This field is required (2 characters minimum).")}</p>}
        </div>)}
        {notice && <p role="alert" className="text-sm text-destructive">{t(notice)}</p>}
        <Button type="submit" disabled={busy} className="w-full"><MessageCircle aria-hidden />{t(busy ? "Preparing…" : "Continue to WhatsApp")}</Button>
        <p className="text-center text-xs text-muted-foreground">{t("Nothing is sent automatically. Press Send in WhatsApp to complete your request.")}</p>
      </form>
    </DialogContent>
  </Dialog>;
}
