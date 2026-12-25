import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

// Tanda titik 3x3, mengikuti gaya logo pada referensi.
export function LogoMark({ className }: { className?: string }) {
  const dots = Array.from({ length: 9 }, (_, i) => ({ x: 4 + (i % 3) * 8, y: 4 + Math.floor(i / 3) * 8, i }));
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("size-6 shrink-0", className)}>
      {dots.map(({ x, y, i }) => (
        <circle key={i} cx={x} cy={y} r="2" className={i === 4 ? "fill-brand-pink" : "fill-foreground"} />
      ))}
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      hash="home"
      aria-label="KrafNifo, ke beranda"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <LogoMark />
      <span className="text-lg font-medium tracking-tight text-foreground">KrafNifo</span>
    </Link>
  );
}
