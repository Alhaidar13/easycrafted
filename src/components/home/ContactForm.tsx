import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { useLanguage } from "@/components/site/LanguageProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buildContactUrl, contactSchema } from "@/lib/contact";

const fields = [
  { key: "name", label: "Full Name", placeholder: "Your full name", type: "text", max: 100, auto: "name" },
  { key: "email", label: "Email Address", placeholder: "you@example.com", type: "email", max: 255, auto: "email" },
  {
    key: "description",
    label: "Project Description",
    placeholder: "Tell us briefly about your business and the website you need.",
    type: "textarea",
    max: 2000,
    auto: "off",
  },
] as const;

const empty = { name: "", email: "", description: "" };
const fieldClass =
  "border-border bg-background/50 placeholder:text-subtle-foreground focus-visible:border-primary/60";

// No backend and no email delivery: the validated message opens in the visitor's WhatsApp.
export function ContactForm() {
  const { t, language } = useLanguage();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  function submit(event: FormEvent) {
    event.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((issue) => [String(issue.path[0]), true])));
      return;
    }
    setErrors({});
    window.open(buildContactUrl(parsed.data, language), "_blank", "noopener,noreferrer");
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-4 text-left">
      {fields.map((field) => {
        const id = `contact-${field.key}`;
        const shared = {
          id,
          required: true,
          maxLength: field.max,
          placeholder: t(field.placeholder),
          value: values[field.key],
          "aria-invalid": !!errors[field.key],
          ...(errors[field.key] ? { "aria-describedby": `${id}-error` } : {}),
        };
        return (
          <div key={field.key} className="space-y-2">
            <Label htmlFor={id}>{t(field.label)}</Label>
            {field.type === "textarea" ? (
              <Textarea
                {...shared}
                rows={4}
                onChange={(e) => setValues((v) => ({ ...v, [field.key]: e.target.value }))}
                className={`resize-y rounded-2xl ${fieldClass}`}
              />
            ) : (
              <Input
                {...shared}
                type={field.type}
                autoComplete={field.auto}
                onChange={(e) => setValues((v) => ({ ...v, [field.key]: e.target.value }))}
                className={`h-12 rounded-2xl ${fieldClass}`}
              />
            )}
            {errors[field.key] ? (
              <p id={`${id}-error`} role="alert" className="text-sm text-destructive">
                {t(
                  field.key === "email"
                    ? "Enter a valid email address."
                    : "This field is required (2 characters minimum).",
                )}
              </p>
            ) : null}
          </div>
        );
      })}
      <Button type="submit" size="lg" className="group w-full">
        {t("Send Message")}
        <Send aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        {t("Your message opens in WhatsApp. Nothing is sent until you press Send there.")}
      </p>
    </form>
  );
}
