import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import {
  Mechanic,
  ModuleCta,
  ModuleHero,
  PhoneShot,
  StatsBand,
} from "@/components/module/ModuleShared";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Sport Module — own the cross-vertical player",
  description:
    "Sport missions, scratch cards and store offers on one coin economy with casino. Margin-safe, standalone-ready, live in 2–4 weeks.",
};

const JOURNEY = [
  ["Opens the app for a big match", "a mission is waiting: win 3 football bets, odds 1.5+"],
  ["Bets settle, mission completes", "earns coins and a no-risk free bet"],
  ["Scratches a card", "more coins from the daily pool"],
  ["Spends coins on a combo boost", "powers the next accumulator"],
  ["Gets nudged into casino", "place a sport bet → 50 free spins"],
];

export default function SportPage() {
  return (
    <>
      <ModuleHero
        kicker="PLUG2WIN · Sport Module"
        title="Gamify your sportsbook."
        accent="Own the cross-vertical player."
        sub="Your most valuable players bet on sport and play casino. Missions, scratch cards and store offers on one shared coin economy finally connect both verticals — or run fully standalone."
      >
        <PhoneShot
          src="/product/sport-missions.png"
          alt="Sport missions list: football, basketball and tennis missions with coin rewards"
          width={768}
          height={1527}
          priority
        />
      </ModuleHero>

      {/* cost of nothing */}
      <section className="section" aria-labelledby="s-cost">
        <div className="container">
          <Reveal>
            <h2 id="s-cost" className={styles.h2}>
              An un-gamified sportsbook <span className={styles.coral}>costs you every week.</span>
            </h2>
          </Reveal>
          <ul className={styles.pains} role="list">
            <Reveal as="li" className={styles.pain}>
              <strong>No daily loop</strong> — bettors return only for events: bet → wait → leave.
            </Reveal>
            <Reveal as="li" delay={80} className={styles.pain}>
              <strong>Casino &amp; sport siloed</strong> — no cross-sell, lost LTV on your best
              players.
            </Reveal>
            <Reveal as="li" delay={160} className={styles.pain}>
              <strong>Blunt bonusing</strong> — free bets with nothing in return, easy to abuse.
            </Reveal>
            <Reveal as="li" delay={240} className={styles.pain}>
              <strong>Churn spikes</strong> — players drop right after a loss or a big event.
            </Reveal>
          </ul>
        </div>
      </section>

      {/* mechanics */}
      <section className={`section ${styles.mechWrap}`} aria-labelledby="s-products" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <h2 id="s-products" className={styles.h2}>
              Three products, <span className={styles.accent}>one coin economy.</span>
            </h2>
          </Reveal>

          <Mechanic
            index={1}
            title="Sport Missions: a daily reason to bet."
            body="Operator-set goals rewarding real betting activity — bets count, volume, wins, accumulators, cross-vertical. Six sports, guided onboarding for first-time bettors."
            without="Bettors show up for the derby and disappear."
            withIt="A mission is always waiting — every matchday becomes a loop."
            visual={
              <PhoneShot src="/product/sport-stag.png" alt="Mission completed popup with a stag mascot and a 2080 coin reward" width={767} height={1458} />
            }
          />

          <Mechanic
            index={2}
            flip
            title="Scratch Card: turn activity into anticipation."
            body="Two ways to play — on deposit or for earned coins. A shared prize pool keeps the top prize big; every prize pays back into the coin economy."
            without="A deposit is just a transaction."
            withIt="Every deposit comes with a scratch-and-win moment."
            visual={
              <PhoneShot src="/product/sport-scratch.png" alt="Sport scratch card revealing a 2080 coin win" width={759} height={1442} />
            }
          />

          <Mechanic
            index={3}
            title="Store Offers: bettors spend coins on sport rewards."
            body="Curated, fixture-linked freebet bundles priced in coins: combo boosts, no-risk free bets, only-win and all-win variants. You set price, stock, limits and segments."
            without="Coins pile up with nothing worth wanting."
            withIt="Bettors grind missions to afford the weekend bundle."
            visual={
              <PhoneShot src="/product/sport-store.png" alt="Sport store with accumulator and bundle offers priced in coins" width={824} height={1566} />
            }
          />
        </div>
      </section>

      {/* margin-safe */}
      <section className={`section ${styles.safeWrap}`} aria-labelledby="s-safe">
        <div className="container">
          <Reveal>
            <h2 id="s-safe" className={styles.h2}>
              Built for sport — <span className={styles.accent}>not casino rules bolted on.</span>
            </h2>
          </Reveal>
          <div className={styles.safeGrid}>
            <Reveal className={styles.safeCard}>
              <h3>Delayed settlement</h3>
              <p>Pending bets count only once settled.</p>
            </Reveal>
            <Reveal delay={80} className={styles.safeCard}>
              <h3>Min-odds rules</h3>
              <p>Block risk-free reward farming.</p>
            </Reveal>
            <Reveal delay={160} className={styles.safeCard}>
              <h3>Real wins only</h3>
              <p>No pushes, refunds or cashouts.</p>
            </Reveal>
            <Reveal delay={240} className={styles.safeCard}>
              <h3>Accumulator-aware</h3>
              <p>Reward high-margin bets more.</p>
            </Reveal>
          </div>
          <Reveal delay={280}>
            <p className={styles.safeFoot}>Engagement that protects your margin.</p>
          </Reveal>
        </div>
      </section>

      {/* journey */}
      <section className="section" aria-labelledby="s-journey">
        <div className="container">
          <Reveal>
            <h2 id="s-journey" className={styles.h2}>
              One event becomes <span className={styles.accent}>a multi-day, two-vertical loop.</span>
            </h2>
          </Reveal>
          <ol className={styles.journey}>
            {JOURNEY.map(([act, result], i) => (
              <Reveal as="li" key={act} delay={i * 90} className={styles.journeyStep}>
                <span className={styles.journeyNum} aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <span className={styles.journeyAct}>{act}</span>
                  <span className={styles.journeyResult}>{result}</span>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <StatsBand
        title="Proven on casino. Designed for sport."
        stats={[
          ["+30%", "Reg → FTD · casino, same engine"],
          ["+22%", "Deposit frequency · casino"],
          [">10%", "Casino-only players placing a first sport bet — design target"],
          ["2–4 wks", "To go live, API only"],
        ]}
        note="Casino numbers are measured on the same engine; sport targets are what we design and tune for. Works with your event feed (e.g. SoftSwiss Kafka) — standalone-ready, zero player PII."
      />

      <ModuleCta
        currentSlug="sport"
        title="Your bettors are already here. Give them a reason to stay."
        body="Turn event-driven traffic into a year-round, cross-vertical loop. Book a 30-minute demo — we'll walk it through on your numbers."
      />
    </>
  );
}
