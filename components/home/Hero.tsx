import { DemoCta } from "../DemoCta";
import { MissionsPhone } from "../MissionsPhone";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.glow} aria-hidden="true" />
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.kicker}>
            <span className={styles.kickerDot} aria-hidden="true" />
            Managed engagement platform
          </p>
          <h1 id="hero-title" className={styles.title}>
            We run retention for <span className={styles.accent}>iGaming operators.</span>
          </h1>
          <p className={styles.sub}>
            Gamification, smart offers, tournaments, sport and analytics — one engine on top of your
            casino or sportsbook, operated by our team. Turn every player visit into revenue.
          </p>
          <div className={styles.ctaRow}>
            <DemoCta>Book a demo</DemoCta>
            <a className="btn btn-ghost" href="#engines">
              Explore the five engines
            </a>
          </div>
          <dl className={styles.proofStrip}>
            <div>
              <dt className="data-label">ARPPU in live A/B</dt>
              <dd>+15–66%</dd>
            </div>
            <div>
              <dt className="data-label">Go-live</dt>
              <dd>≤ 2 weeks</dd>
            </div>
            <div>
              <dt className="data-label">Player data we take</dt>
              <dd>Zero PII</dd>
            </div>
          </dl>
        </div>

        <div className={styles.scene} aria-hidden="true">
          <div className={styles.phone}>
            <MissionsPhone className={styles.phoneFill} />
          </div>

          <div className={`${styles.float} ${styles.offerCard}`}>
            <span className={styles.offerKicker}>Smart offer · for player #208102</span>
            <span className={styles.offerBody}>
              100 FS <em>+ 100 coins</em>
            </span>
            <span className={styles.offerBar}>
              <span />
            </span>
          </div>

          <div className={`${styles.float} ${styles.metricCard}`}>
            <span className="data-label">Deposit frequency</span>
            <span className={styles.metricValue}>+22%</span>
          </div>

          <div className={`${styles.float} ${styles.raceCard}`}>
            <span className={styles.racePos}>#3</span>
            <span className={styles.raceLabel}>
              in prize zone
              <em>tournament live · 5d:22h</em>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
