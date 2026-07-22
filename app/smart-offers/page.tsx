import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import {
  ModuleCta,
  ModuleHero,
  PhoneShot,
  StatsBand,
} from "@/components/module/ModuleShared";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Smart Offers — every player gets their own offer",
  description:
    "Dynamic LiveOps generates a personal bonus offer per player in real time — bonus type, amount, goal, duration and wording — inside your guardrails.",
};

const PIPELINE = ["Eligibility", "Bonus & amount", "Goal & duration", "Wording & image"];

const MOMENTS: Array<[string, string]> = [
  ["After a losing streak", "Cashback, right on time"],
  ["Abandoning a deposit", "A deposit sweetener"],
  ["Gone quiet", "A comeback boost"],
  ["A segment shift", "An offer that fits the new profile"],
];

export default function SmartOffersPage() {
  return (
    <>
      <ModuleHero
        kicker="PLUG2WIN · Dynamic LiveOps"
        title="Every player gets their own offer."
        accent="Automatically."
        sub="The engine reacts to live player events, reads that player's gambling profile, and assembles a tailored offer on the fly — with no CRM manager building campaigns."
      >
        <PhoneShot src="/product/offer-popup.png" alt="A casino home screen with a personalized welcome offer, branded for the operator" width={360} height={891} priority />
      </ModuleHero>

      {/* problem */}
      <section className="section" aria-labelledby="so-problem">
        <div className="container">
          <Reveal>
            <h2 id="so-problem" className={styles.h2}>
              Manual campaigns <span className={styles.coral}>can&apos;t scale to every player.</span>
            </h2>
            <p className={styles.lede}>
              A manager hand-picks the trigger, offer, bonus and segment for every campaign. It
              works — until it doesn&apos;t: brands × dozens of segments is impossible to hand-tune,
              everyone in a segment gets the same offer, and by the time you notice, the player has
              left.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p className={styles.bigStat}>
              <strong>1</strong> offer per segment — no matter who&apos;s behind the screen.
              <span>Today&apos;s manual reality.</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* pipeline diagram */}
      <section className={`section ${styles.pipeWrap}`} aria-labelledby="so-how">
        <div className="container">
          <Reveal>
            <h2 id="so-how" className={styles.h2}>
              Profile in. <span className={styles.accent}>Personalized offer out.</span>
            </h2>
            <p className={styles.lede}>
              A living gambling profile of every player — who they are right now, their churn risk
              and appetite — feeds a decision engine that assembles the whole offer automatically.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div
              className={styles.pipeline}
              role="img"
              aria-label="Decision pipeline: player profile and your guardrails feed the engine, which decides eligibility, bonus and amount, goal and duration, wording and image — served through your LiveOps."
            >
              <div className={styles.pipeInputs}>
                <div className={styles.pipeInput}>
                  <span className="data-label">Player profile</span>
                  <span>live behaviour, value &amp; pace</span>
                </div>
                <div className={styles.pipeInput}>
                  <span className="data-label">Your config &amp; pool</span>
                  <span>guardrails, budgets &amp; content</span>
                </div>
              </div>

              <div className={styles.pipeEngine}>
                <span className={styles.pipeEngineName}>Decision engine</span>
                <ol className={styles.pipeSteps}>
                  {PIPELINE.map((s, i) => (
                    <li key={s} style={{ animationDelay: `${i * 0.6}s` }}>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>

              <div className={styles.pipeOut}>
                <span className="data-label">Served via your LiveOps</span>
                <span>a personal offer — the player just sees it appear</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* moments */}
      <section className="section" aria-labelledby="so-moments">
        <div className="container">
          <Reveal>
            <h2 id="so-moments" className={styles.h2}>
              The right offer, <span className={styles.accent}>the moment it matters.</span>
            </h2>
          </Reveal>
          <ul className={styles.moments} role="list">
            {MOMENTS.map(([trigger, offer], i) => (
              <Reveal as="li" key={trigger} delay={i * 90} className={styles.moment}>
                <span className={styles.momentTrigger}>{trigger}</span>
                <span className={styles.momentArrow} aria-hidden="true">
                  →
                </span>
                <span className={styles.momentOffer}>{offer}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={200}>
            <p className={styles.momentsFoot}>
              Every reward is sized to the player — never trivial, never more than they&apos;re
              worth. Gentler for new and fading players, more ambitious for your best.
            </p>
          </Reveal>
        </div>
      </section>

      {/* control */}
      <section className={`section ${styles.controlWrap}`} aria-labelledby="so-control">
        <div className={`container ${styles.controlGrid}`}>
          <Reveal>
            <div>
              <h2 id="so-control" className={styles.h2}>
                The engine stays <span className={styles.accent}>inside your rules.</span>
              </h2>
              <ul className={styles.controlList} role="list">
                <li>
                  <strong>Budgets</strong> — per offer, per day, per month, plus a bonus-to-GGR cap.
                </li>
                <li>
                  <strong>Eligible &amp; blocked segments</strong> — you decide who the engine may
                  touch.
                </li>
                <li>
                  <strong>One master kill switch</strong> — audited, instant.
                </li>
                <li>
                  <strong>A decision trace on every offer</strong> — plus live dashboards for
                  acceptance, deposit conversion and bonus ROI. Nothing fails silently.
                </li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={130}>
            <div className={styles.budgetCard} aria-hidden="true">
              <span className="data-label">Engine controls</span>
              <div className={styles.budgetRow}>
                <span>Monthly budget</span>
                <strong>€48,000</strong>
              </div>
              <div className={styles.budgetBar}>
                <span style={{ width: "62%" }} />
              </div>
              <div className={styles.budgetRow}>
                <span>Bonus / GGR cap</span>
                <strong className={styles.ok}>25% · within cap</strong>
              </div>
              <div className={styles.budgetRow}>
                <span>Master kill switch</span>
                <span className={styles.switch} data-on="true">
                  <span />
                </span>
              </div>
              <p className={styles.trace}>
                Decision trace: fading player → cashback, sized to how he plays, capped at his own
                deposits · €12
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <StatsBand
        title="The engine is proven. Now it runs itself."
        stats={[
          ["+30%", "Reg → FTD conversion"],
          ["−13%", "One-time depositors"],
          ["+22%", "Deposit frequency"],
          ["−30%", "Bonus cost in a quarter"],
        ]}
        tone="brand"
        note="Measured on casino brands running the same PLUG2WIN LiveOps engine. Dynamic per-player generation adds higher acceptance and near-zero manual campaign work on top."
      />

      <ModuleCta
        currentSlug="smart-offers"
        title="Stop building campaigns. Start generating them."
        body="Give every player an offer built for them — automatically, on the engine you may already run. We'll walk through live dashboards on the demo."
      />
    </>
  );
}
