import Link from "next/link";
import { MODULES } from "@/lib/modules";
import { DemoCta } from "./DemoCta";
import { Logo } from "./Logo";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Link href="/" aria-label="PLUG2WIN home">
            <Logo />
          </Link>
          <p className={styles.blurb}>
            Managed engagement platform for iGaming operators. Five engines, one coin economy — run
            by the team that built them.
          </p>
          <DemoCta>Book a demo</DemoCta>
        </div>

        <nav className={styles.col} aria-label="Modules (footer)">
          <span className="data-label">Platform</span>
          {MODULES.map((m) => (
            <Link key={m.slug} href={`/${m.slug}`} className={styles.link}>
              {m.name}
            </Link>
          ))}
        </nav>

        <div className={styles.col}>
          <span className="data-label">Fits your stack</span>
          <span className={styles.fact}>SoftSwiss &amp; TrueLabel — native</span>
          <span className={styles.fact}>Any platform with a bonus API + event stream</span>
          <span className={styles.fact}>Zero PII — tokenized events only</span>
          <span className={styles.fact}>Live in up to 2 weeks</span>
        </div>
      </div>

      <div className={`container ${styles.legal}`}>
        <span>© {new Date().getFullYear()} PLUG2WIN</span>
        <span>Built for regulated markets — MGA / UKGC-grade data protection</span>
      </div>
    </footer>
  );
}
