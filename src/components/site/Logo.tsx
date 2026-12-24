import { useLanguage } from "@/components/site/LanguageProvider";
import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("size-6 shrink-0", className)}>
      <rect x="3" y="4" width="18" height="3.5" rx="1" className="fill-foreground" />
      <rect x="3" y="10.25" width="11" height="3.5" rx="1" className="fill-primary" />
      <rect x="3" y="16.5" width="18" height="3.5" rx="1" className="fill-foreground" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <Link
      to="/"
      aria-label={t("Easycraft home")}
      className={cn(
        "inline-flex items-center gap-2.5 rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <LogoMark />
      <span className="font-display text-base font-extrabold tracking-[0.2em] text-foreground">{t("EASYCRAFT")}</span>
    </Link>
  );
}
