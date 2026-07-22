import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { MODULES } from "@/lib/modules";
import { DemoCta } from "../DemoCta";
import { Reveal } from "../Reveal";
import styles from "./ModuleShared.module.css";

/* ————— hero ————— */

export function ModuleHero({
  kicker,
  title,
  accent,
  sub,
  children,
}: {
  kicker: string;
  title: string;
  accent: string;
  sub: string;
  children?: ReactNode;
}) {
  return (
    <section className={styles.hero} aria-labelledby="module-title">
      <div className={styles.heroGlow} aria-hidden="true" />
      <div className={`container ${styles.heroGrid}`}>
        <div>
          <p className={styles.kicker}>{kicker}</p>
          <h1 id="module-title" className={styles.heroTitle}>
            {title} <span className={styles.accent}>{accent}</span>
          </h1>
          <p className={styles.heroSub}>{sub}</p>
          <div className={styles.heroCtas}>
            <DemoCta>Book a demo</DemoCta>
            <Link className="btn btn-ghost" href="/#engines">
              All five engines
            </Link>
          </div>
        </div>
        {children ? <div className={styles.heroVisual}>{children}</div> : null}
      </div>
    </section>
  );
}

/* ————— phone frame ————— */

export function PhoneFrame({ children }: { children: ReactNode }) {
  return <span className={styles.phone}>{children}</span>;
}

export function PhoneShot({
  src,
  alt,
  width = 412,
  height = 917,
  priority = false,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
}) {
  return (
    <span className={styles.phone}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes="(max-width: 880px) 80vw, 272px"
        className={styles.phoneImg}
      />
    </span>
  );
}

/* ————— mechanic row ————— */

export function Mechanic({
  index,
  title,
  body,
  badge,
  without,
  withIt,
  visual,
  flip = false,
}: {
  index: number;
  title: string;
  body: string;
  badge?: string;
  without?: string;
  withIt?: string;
  visual: ReactNode;
  flip?: boolean;
}) {
  return (
    <Reveal as="div" className={`${styles.mech} ${flip ? styles.mechFlip : ""}`}>
      <div className={styles.mechCopy}>
        <p className={styles.mechIndex}>
          Mechanic {String(index).padStart(2, "0")}
          {badge ? <span className={styles.badge}>{badge}</span> : null}
        </p>
        <h3 className={styles.mechTitle}>{title}</h3>
        <p className={styles.mechBody}>{body}</p>
        {without && withIt ? (
          <div className={styles.compare}>
            <span className={styles.compareWithout}>
              <em>Without it</em>
              {without}
            </span>
            <span className={styles.compareWith}>
              <em>With it</em>
              {withIt}
            </span>
          </div>
        ) : null}
      </div>
      <div className={styles.mechVisual}>{visual}</div>
    </Reveal>
  );
}

/* ————— stats band ————— */

export function StatsBand({
  title,
  stats,
  note,
  tone = "gold",
}: {
  title: string;
  stats: Array<[string, string]>;
  note?: string;
  tone?: "gold" | "brand";
}) {
  return (
    <section className={`section ${styles.statsWrap}`} aria-label="Results">
      <div className="container">
        <Reveal>
          <h2 className={styles.statsTitle}>{title}</h2>
        </Reveal>
        <Reveal delay={100}>
          <dl className={styles.statsBand} data-tone={tone}>
            {stats.map(([value, label]) => (
              <div key={label} className={styles.statsItem}>
                <dd>{value}</dd>
                <dt className="data-label">{label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
        {note ? (
          <Reveal delay={150}>
            <p className={styles.statsNote}>{note}</p>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

/* ————— closing cta ————— */

export function ModuleCta({ title, body, currentSlug }: { title: string; body: string; currentSlug: string }) {
  const others = MODULES.filter((m) => m.slug !== currentSlug);
  return (
    <section className={`section ${styles.ctaWrap}`} aria-labelledby="module-cta">
      <div className="container">
        <Reveal>
          <h2 id="module-cta" className={styles.ctaTitle}>
            {title}
          </h2>
          <p className={styles.ctaBody}>{body}</p>
          <DemoCta className={`btn btn-primary ${styles.ctaBtn}`}>
            Book a 30-min demo
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M7 17 17 7m0 0H9m8 0v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </DemoCta>
        </Reveal>

        <Reveal delay={140}>
          <nav className={styles.others} aria-label="Other modules">
            <span className="data-label">More from the platform</span>
            <div className={styles.otherLinks}>
              {others.map((m) => (
                <Link key={m.slug} href={`/${m.slug}`} className={styles.otherLink}>
                  <strong>{m.short}</strong>
                  <span>{m.tagline}</span>
                </Link>
              ))}
            </div>
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
