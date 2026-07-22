import Link from "next/link";
import { DemoCta } from "@/components/DemoCta";
import { MODULES } from "@/lib/modules";

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: "55vh", overflow: "clip" }}>
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "3rem",
          alignItems: "center",
        }}
      >
        <div>
          <p className="data-label">404 — page not found</p>
          <h1 style={{ fontSize: "var(--text-2xl)", marginTop: "0.8rem", maxWidth: "22ch" }}>
            This page churned. <span style={{ color: "var(--brand)" }}>Let&apos;s win it back.</span>
          </h1>
          <p style={{ marginTop: "1rem", color: "var(--ink-mute)", maxWidth: "48ch" }}>
            The address doesn&apos;t exist — but the five engines do. Start from the platform
            overview or jump straight into a module.
          </p>
          <div style={{ marginTop: "1.8rem", display: "flex", gap: "0.9rem", flexWrap: "wrap" }}>
            <Link className="btn btn-primary" href="/">
              Back to the platform
            </Link>
            <DemoCta className="btn btn-ghost">Book a demo</DemoCta>
          </div>
          <nav
            aria-label="Modules"
            style={{ marginTop: "2.5rem", display: "flex", gap: "0.6rem 1.4rem", flexWrap: "wrap" }}
          >
            {MODULES.map((m) => (
              <Link
                key={m.slug}
                href={`/${m.slug}`}
                style={{ color: "var(--brand)", fontWeight: 600, fontSize: "var(--text-sm)" }}
              >
                {m.name}
              </Link>
            ))}
          </nav>
        </div>

        <svg
          viewBox="0 0 34 34"
          aria-hidden="true"
          style={{
            width: "min(22rem, 100%)",
            justifySelf: "center",
            color: "var(--brand)",
            opacity: 0.14,
            transform: "rotate(-8deg)",
            filter: "drop-shadow(0 0 40px oklch(80% 0.175 162 / 0.35))",
          }}
        >
          <path
            d="M13 3h8a2 2 0 0 1 2 2v3.1a1 1 0 0 0 1.5.9 4.4 4.4 0 0 1 2.2-.6 4.5 4.5 0 0 1 0 9 4.4 4.4 0 0 1-2.2-.6 1 1 0 0 0-1.5.9V21a2 2 0 0 1-2 2h-3.1a1 1 0 0 0-.9 1.5c.38.65.6 1.4.6 2.2a4.5 4.5 0 0 1-9 0c0-.8.22-1.55.6-2.2a1 1 0 0 0-.9-1.5H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h3.1a1 1 0 0 0 .9-1.5 4.4 4.4 0 0 1-.6-2.2A4.5 4.5 0 0 1 13 2.8Z"
            fill="currentColor"
            transform="translate(1 2)"
          />
        </svg>
      </div>
    </section>
  );
}
