import { useRef, type HTMLAttributes, type ReactNode } from "react";

import { cn } from "@/lib/utils";

// Kartu kaca dengan cahaya yang mengikuti kursor (pola "spotlight card").
export function SpotlightCard({
  children,
  className,
  ...rest
}: { children: ReactNode } & HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--sx", `${e.clientX - r.left}px`);
        el.style.setProperty("--sy", `${e.clientY - r.top}px`);
      }}
      className={cn("group/spot glass relative overflow-hidden rounded-3xl", className)}
      {...rest}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(22rem circle at var(--sx, 50%) var(--sy, 0%), color-mix(in oklab, var(--brand-pink) 22%, transparent), color-mix(in oklab, var(--primary) 12%, transparent) 40%, transparent 70%)",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
