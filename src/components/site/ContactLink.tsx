import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { contactHref } from "@/config/site";

// Leads to the configured contact channel, or to the contact area while none is set.
export function ContactLink({ children, ...props }: { children: ReactNode; className?: string }) {
  return contactHref ? (
    <a href={contactHref} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  ) : (
    <Link to="/" hash="contact" {...props}>
      {children}
    </Link>
  );
}
