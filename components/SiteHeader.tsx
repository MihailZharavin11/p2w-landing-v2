"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MODULES } from "@/lib/modules";
import { DemoCta } from "./DemoCta";
import { Logo } from "./Logo";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={styles.blur} aria-hidden="true" />
      <div className={`container ${styles.bar}`}>
        <Link href="/" className={styles.logoLink} aria-label="PLUG2WIN home">
          <Logo />
        </Link>

        <nav className={styles.nav} aria-label="Modules">
          {MODULES.map((m) => (
            <Link
              key={m.slug}
              href={`/${m.slug}`}
              className={styles.navLink}
              aria-current={pathname === `/${m.slug}` ? "page" : undefined}
            >
              {m.short}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <DemoCta className={`btn btn-primary ${styles.cta}`}>Book a demo</DemoCta>
          <button
            className={styles.burger}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span data-open={open} />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={styles.mobileMenu} data-open={open}>
        <nav aria-label="Modules (mobile)">
          {MODULES.map((m, i) => (
            <Link
              key={m.slug}
              href={`/${m.slug}`}
              className={styles.mobileLink}
              style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}
              data-open={open}
            >
              <span className={styles.mobileName}>{m.name}</span>
              <span className={styles.mobileTag}>{m.tagline}</span>
            </Link>
          ))}
        </nav>
        <DemoCta className={`btn btn-primary ${styles.mobileCta}`}>Book a demo</DemoCta>
      </div>
    </header>
  );
}
