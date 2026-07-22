import type { ReactNode } from "react";
import { DEMO_URL } from "@/lib/modules";

/** Every "Book a demo" link on the site: same URL, same new-tab cue for a11y. */
export function DemoCta({ className = "btn btn-primary", children }: { className?: string; children: ReactNode }) {
  return (
    <a
      className={className}
      href={DEMO_URL}
      target="_blank"
      rel="noreferrer"
      title="Opens Calendly in a new tab"
    >
      {children}
      <span className="sr-only"> (opens Calendly in a new tab)</span>
    </a>
  );
}
