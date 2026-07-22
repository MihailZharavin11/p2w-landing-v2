import type { Metadata } from "next";
import Image from "next/image";
import { ChurnMini } from "@/components/module/ChurnMini";
import { Reveal } from "@/components/Reveal";
import { ModuleCta, ModuleHero, StatsBand } from "@/components/module/ModuleShared";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Analytics — know every player, decide with data",
  description:
    "Segments, churn risk and LTV forecasts on every player, refreshed daily inside the P2W admin. Retention instead of losses; precise targeting instead of carpet-bombing bonuses.",
};

const SHIFTS: Array<[string, string]> = [
  ["Working blind, on gut feeling", "Segments, churn risk and LTV forecast on every player"],
  ["Churn noticed after the player is gone", "At-risk players flagged in advance — still saveable"],
  ["Blanket bonuses to everyone", "Budget by Revenue at Risk — LTV × churn"],
  ["VIPs hunted in manual exports", "Whale tracker, always up to date"],
  ["Yesterday's report from BI", "A fresh daily snapshot in your admin"],
];

const DIMENSIONS = [
  "Lifecycle",
  "Value tier",
  "Activity level",
  "Gamification engagement",
  "Deposit behavior",
  "GGR profile",
  "Game preference",
  "Session pattern",
];

const DASHBOARDS = [
  {
    src: "/product/analytics-dash.png",
    w: 1600,
    h: 827,
    alt: "Overview dashboard: total players, average LTV, weekly GGR, model status and trends",
    label: "Overview — the brand's pulse in 10 seconds",
  },
  {
    src: "/product/analytics-churn.png",
    w: 1600,
    h: 1015,
    alt: "Churn dashboard: risk distribution donut, daily churn trend and risk by segment",
    label: "Churn — who to save right now",
  },
  {
    src: "/product/analytics-ltv.png",
    w: 1600,
    h: 553,
    alt: "LTV forecast dashboard with predicted book value and revenue at risk",
    label: "LTV — budget by future value",
  },
  {
    src: "/product/analytics-transitions.png",
    w: 1600,
    h: 760,
    alt: "Segment transitions dashboard showing player movements between groups",
    label: "Transitions — see the trend before it hits revenue",
  },
];

export default function AnalyticsPage() {
  return (
    <>
      <ModuleHero
        kicker="PLUG2WIN · Analytics Module"
        title="Know every player."
        accent="Decide with data."
        sub="Player intelligence inside the P2W admin — segments, churn risk and LTV forecasts on every player, refreshed daily. Retention instead of losses; precise targeting instead of carpet-bombing bonuses."
      >
        <ChurnMini />
      </ModuleHero>

      {/* shifts */}
      <section className="section" aria-labelledby="a-shift">
        <div className="container">
          <Reveal>
            <h2 id="a-shift" className={styles.h2}>
              Tens of thousands of players. <span className={styles.coral}>Decisions made blind.</span>
            </h2>
          </Reveal>
          <ul className={styles.rows} role="list">
            {SHIFTS.map(([before, after], i) => (
              <Reveal as="li" key={before} delay={i * 80} className={styles.row}>
                <span className={styles.before}>{before}</span>
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
                <span className={styles.after}>{after}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* how it works */}
      <section className={`section ${styles.mlWrap}`} aria-labelledby="a-how">
        <div className="container">
          <Reveal>
            <h2 id="a-how" className={styles.h2}>
              A decision-making hub <span className={styles.accent}>for your player base.</span>
            </h2>
          </Reveal>
          <Reveal delay={110}>
            <div
              className={styles.mlFlow}
              role="img"
              aria-label="Player behavior — bets, deposits, sessions — feeds ML models for churn, LTV and clustering, recalculated daily, and lands as dashboards, lists and profiles in the admin."
            >
              <div className={styles.mlNode}>
                <span className="data-label">Player behavior</span>
                <span>bets · deposits · sessions</span>
              </div>
              <span className={styles.mlArrow} aria-hidden="true" />
              <div className={`${styles.mlNode} ${styles.mlNodeEngine}`}>
                <span className="data-label" style={{ color: "var(--brand)" }}>
                  ML models
                </span>
                <span>churn · LTV · clustering — recalculated daily</span>
              </div>
              <span className={styles.mlArrow} aria-hidden="true" />
              <div className={styles.mlNode}>
                <span className="data-label">Analytics module</span>
                <span>dashboards, lists, profiles in your admin</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className={styles.dimsBlock}>
              <p className={styles.dimsTitle}>Any audience that matters — in clicks, not exports:</p>
              <ul className={styles.dims} role="list">
                {DIMENSIONS.map((d, i) => (
                  <li key={d} style={{ animationDelay: `${i * 0.42}s` }}>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* dashboards */}
      <section className="section" aria-labelledby="a-dash">
        <div className="container">
          <Reveal>
            <h2 id="a-dash" className={styles.h2}>
              Inside the module: <span className={styles.accent}>real dashboards, daily fresh.</span>
            </h2>
          </Reveal>
          <div className={styles.dashGrid}>
            {DASHBOARDS.map((d, i) => (
              <Reveal key={d.src} delay={i * 100} className={styles.dash}>
                <Image src={d.src} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 880px) 100vw, 560px" />
                <span className="data-label">{d.label}</span>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <p className={styles.dashFoot}>
              Plus Segment Explorer, the player-list workhorse, a full single-player dossier, whale
              tracker, cohorts and Model Health with audited backtesting. Read-only, strict brand
              isolation — safe for any employee.
            </p>
          </Reveal>
        </div>
      </section>

      <StatsBand
        title="Honest numbers. No inflated expectations."
        stats={[
          ["0.91", "Churn model AUC"],
          ["Daily", "Full snapshot recalculation"],
          ["8", "Segmentation dimensions"],
          ["Read-only", "Never touches game logic"],
        ]}
        tone="brand"
        note="Predictions are probabilities that rank who to save first — false positives happen, and we say so. LTV is a forward view that sharpens as history accumulates. Dashboards above show demo data."
      />

      <ModuleCta
        currentSlug="analytics"
        title="See your own players in it."
        body="The module is live in the P2W admin today. Book a demo — we'll walk through real dashboards and show what your retention team sees on day one."
      />
    </>
  );
}
