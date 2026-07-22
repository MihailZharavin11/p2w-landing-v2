import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { ModuleCta, ModuleHero, StatsBand } from "@/components/module/ModuleShared";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Tournaments — players compete, you keep them longer",
  description:
    "Timed leaderboard competitions powered by real gameplay: 12 scoring types, live ranks under 2 seconds, no-code setup, rewards up to physical prizes.",
};

const LOOP = [
  ["Play", "every qualifying bet scores in real time"],
  ["Earn points", "12 scoring types, from turnover to max multiplier"],
  ["Climb", "live leaderboard, updated in under 2 seconds"],
  ["Win prizes", "top ranks share the pool — no one leaves empty-handed"],
];

const SCORING = [
  "Multiplier tiers",
  "Total turnover",
  "Total win",
  "Max multiplier",
  "Net win",
  "Win/bet ratio",
  "Bet count",
  "Win count",
  "Deposit amount",
  "Sum of wins",
  "Points per spin",
  "Custom formula",
];

export default function TournamentsPage() {
  return (
    <>
      <ModuleHero
        kicker="PLUG2WIN · Tournaments"
        title="Players compete."
        accent="You keep them longer."
        sub="A timed leaderboard competition powered by real gameplay. Players climb a live board and win from the prize pool — more sessions, deposits and retention from players you already have."
      >
        <Image
          src="/product/tournament-card.png"
          alt="Live tournament card: Jackpot Overdrive, prize pool €10,893, your position #3 — in prize zone"
          width={587}
          height={858}
          priority
          sizes="(max-width: 880px) 80vw, 304px"
          className={styles.heroCard}
        />
      </ModuleHero>

      {/* loop */}
      <section className="section" aria-labelledby="t-loop">
        <div className="container">
          <Reveal>
            <h2 id="t-loop" className={styles.h2}>
              The loop is simple: <span className={styles.accent}>play, climb, win.</span>
            </h2>
          </Reveal>
          <ol className={styles.loop}>
            {LOOP.map(([name, desc], i) => (
              <Reveal as="li" key={name} delay={i * 100} className={styles.loopStep}>
                <span className={styles.loopNum} aria-hidden="true">
                  {i + 1}
                </span>
                <span className={styles.loopName}>{name}</span>
                <span className={styles.loopDesc}>{desc}</span>
                {i < LOOP.length - 1 ? (
                  <span className={styles.loopArrow} aria-hidden="true">
                    →
                  </span>
                ) : null}
              </Reveal>
            ))}
          </ol>
          <Reveal delay={220}>
            <div className={styles.loopFacts}>
              <span>Standalone module</span>
              <span>Auto-join on first qualifying bet</span>
              <span>No-code config</span>
              <span>Masked player IDs</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* three states */}
      <section className={`section ${styles.statesWrap}`} aria-labelledby="t-states">
        <div className="container">
          <Reveal>
            <h2 id="t-states" className={styles.h2}>
              Every screen built to <span className={styles.accent}>pull players back in.</span>
            </h2>
            <p className={styles.lede}>
              Upcoming builds anticipation, Active keeps the race on screen, Completed celebrates —
              and sells the next one.
            </p>
          </Reveal>
          <div className={styles.states}>
            <Reveal className={styles.state}>
              <Image src="/product/tournament-upcoming.png" alt="Upcoming tournament card with prize pool and countdown to start" width={588} height={860} sizes="(max-width: 900px) 320px, 30vw" />
              <span className="data-label">Upcoming</span>
            </Reveal>
            <Reveal delay={110} className={styles.state}>
              <Image src="/product/tournament-card.png" alt="Live tournament card showing your position in the prize zone" width={587} height={858} sizes="(max-width: 900px) 320px, 30vw" />
              <span className="data-label">Active — you're #3</span>
            </Reveal>
            <Reveal delay={220} className={styles.state}>
              <Image src="/product/tournament-finished.png" alt="Completed tournament card with final rank and prize won" width={587} height={858} sizes="(max-width: 900px) 320px, 30vw" />
              <span className="data-label">Completed — prize paid</span>
            </Reveal>
          </div>
          <Reveal delay={260}>
            <p className={styles.statesFoot}>
              An on-game widget keeps live rank, score and countdown on screen — only on games that
              count. Run it loud, or run it silent.
            </p>
          </Reveal>
        </div>
      </section>

      {/* scoring + formats */}
      <section className="section" aria-labelledby="t-scoring">
        <div className={`container ${styles.scoringGrid}`}>
          <Reveal>
            <div>
              <h2 id="t-scoring" className={styles.h2}>
                12 ways to score. <span className={styles.accent}>Infinite ways to shape play.</span>
              </h2>
              <p className={styles.lede}>
                One engine covers a whole calendar of formats: turnover races, max-multiplier hunts,
                deposit races — one-off, daily, weekly or multi-round, open or segmented, VIP and
                casual in parallel pools.
              </p>
              <p className={styles.rewards}>
                Rewards: cash, bonus cash, free spins, coins, lootboxes —{" "}
                <strong>even physical prizes.</strong> Payouts run automatically from bonuses you
                already have.
              </p>
            </div>
          </Reveal>
          <Reveal delay={130}>
            <ul className={styles.scoring} role="list">
              {SCORING.map((s, i) => (
                <li key={s} style={{ animationDelay: `${i * 0.32}s` }}>
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <StatsBand
        title="Built and run by our team — live in days."
        stats={[
          ["<2s", "Leaderboard refresh"],
          ["12", "Scoring types"],
          ["−15%", "Player drop-off with live competition"],
          ["0", "Dev time to launch"],
        ]}
        tone="brand"
        note="Drop-off figure is a mobile-gaming benchmark, illustrative for iGaming. An 8-step no-code wizard covers schedule, scoring, participation, restrictions, segmentation and rewards; the live dashboard lets you extend, cancel, duplicate or seed a winner in one click."
      />

      <ModuleCta
        currentSlug="tournaments"
        title="Launch in days. Keep players longer."
        body="Re-engage the players you already pay to acquire — more sessions and wagering from the same traffic, run by your team with no dev time."
      />
    </>
  );
}
