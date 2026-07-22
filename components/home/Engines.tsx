import Image from "next/image";
import Link from "next/link";
import { MissionsPhone } from "../MissionsPhone";
import { Reveal } from "../Reveal";
import styles from "./Engines.module.css";

const ARROW = (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <path d="M5 12h13m0 0-5-5m5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Engines() {
  return (
    <section className="section" id="engines" aria-labelledby="engines-title">
      <div className="container">
        <Reveal>
          <h2 id="engines-title" className={styles.title}>
            One platform. <span className={styles.accent}>Five engines.</span>
          </h2>
          <p className={styles.lede}>
            Each one works standalone. Together they share a single coin economy — and every screen
            of it wears your brand, not ours.
          </p>
        </Reveal>

        <div className={styles.mosaic}>
          <Reveal className={`${styles.tile} ${styles.tileGamification}`}>
            <Link href="/gamification" className={styles.tileLink}>
              <div className={styles.tileCopy}>
                <h3>Casino Gamification</h3>
                <p>
                  An always-on meta-game: missions, piggy bank, scratch cards, wheel, store,
                  lootboxes. A reason to return every day.
                </p>
                <span className={styles.tileCta}>Explore the module {ARROW}</span>
              </div>
              <div className={styles.tileShot}>
                <MissionsPhone />
              </div>
            </Link>
          </Reveal>

          <Reveal delay={80} className={`${styles.tile} ${styles.tileOffers}`}>
            <Link href="/smart-offers" className={styles.tileLink}>
              <div className={styles.tileCopy}>
                <h3>Smart Offers</h3>
                <p>
                  The engine reads each player and builds their offer on the fly — type, amount, goal
                  and wording. No manager required.
                </p>
                <span className={styles.tileCta}>Explore the module {ARROW}</span>
              </div>
              <div className={styles.offerDemo} aria-hidden="true">
                <span className={styles.offerLine} data-step="1">
                  losing streak → cashback
                </span>
                <span className={styles.offerLine} data-step="2">
                  gone quiet → comeback boost
                </span>
                <span className={styles.offerLine} data-step="3">
                  abandoned deposit → sweetener
                </span>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={140} className={`${styles.tile} ${styles.tileTournaments}`}>
            <Link href="/tournaments" className={styles.tileLink}>
              <div className={styles.tileCopy}>
                <h3>Tournaments</h3>
                <p>Live races on the game screen. 12 ways to score, leaderboard under 2 seconds.</p>
                <span className={styles.tileCta}>Explore the module {ARROW}</span>
              </div>
              <div className={styles.tileShot}>
                <Image src="/product/tournament-card.png" alt="Live tournament card with prize pool and player position" width={587} height={858} sizes="(max-width: 900px) 80vw, 272px" />
              </div>
            </Link>
          </Reveal>

          <Reveal delay={200} className={`${styles.tile} ${styles.tileSport}`}>
            <Link href="/sport" className={styles.tileLink}>
              <div className={styles.tileCopy}>
                <h3>Sport</h3>
                <p>
                  Bet missions, scratch and store for the sportsbook — one coin balance with casino,
                  margin-safe rules.
                </p>
                <span className={styles.tileCta}>Explore the module {ARROW}</span>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={260} className={`${styles.tile} ${styles.tileAnalytics}`}>
            <Link href="/analytics" className={styles.tileLink}>
              <div className={styles.tileCopy}>
                <h3>Analytics</h3>
                <p>
                  Churn risk, LTV forecast and 8-dimension segmentation on every player — refreshed
                  daily in your admin.
                </p>
                <span className={styles.tileCta}>Explore the module {ARROW}</span>
              </div>
              <div className={styles.tileShotWide}>
                <Image src="/product/analytics-dash.png" alt="Analytics overview dashboard with player KPIs and churn trends" width={1600} height={827} sizes="(max-width: 900px) 100vw, 608px" />
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
