import type { Metadata } from "next";
import { MissionsPhone } from "@/components/MissionsPhone";
import { Reveal } from "@/components/Reveal";
import {
  Mechanic,
  ModuleCta,
  ModuleHero,
  PhoneFrame,
  PhoneShot,
  StatsBand,
} from "@/components/module/ModuleShared";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Casino Gamification — always-on meta-game",
  description:
    "Missions, piggy bank, scratch cards, wheel of fortune, bonus store and lootboxes — an evergreen meta-game on top of your casino, live in up to 2 weeks.",
};

export default function GamificationPage() {
  return (
    <>
      <ModuleHero
        kicker="PLUG2WIN · Casino Gamification"
        title="Gamification."
        accent="Always on."
        sub="An evergreen meta-game running on top of your casino 24/7 — available to the player at any moment, between and beyond bets. No campaign required."
      >
        <PhoneFrame>
          <MissionsPhone />
        </PhoneFrame>
      </ModuleHero>

      {/* psychology */}
      <section className="section" aria-labelledby="psych-title">
        <div className="container">
          <Reveal>
            <h2 id="psych-title" className={styles.psychTitle}>
              Bonuses are passive. <span className={styles.accent}>Gamification is active.</span>
            </h2>
          </Reveal>
          <div className={styles.psych}>
            <Reveal className={styles.psychCard}>
              <span className="data-label" style={{ color: "var(--coral)" }}>
                Bonus
              </span>
              <p className={styles.psychQuote}>A transaction.</p>
              <p className={styles.psychNote}>
                One and done. The player receives → uses → forgets.
              </p>
            </Reveal>
            <Reveal delay={110} className={`${styles.psychCard} ${styles.psychCardActive}`}>
              <span className="data-label" style={{ color: "var(--brand)" }}>
                Gamification
              </span>
              <p className={styles.psychQuote}>A relationship.</p>
              <p className={styles.psychNote}>
                Ongoing engagement. The player <strong>earns → progresses → achieves</strong>.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* mechanics */}
      <section className="section" aria-labelledby="mech-title" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <h2 id="mech-title" className={styles.mechHeading}>
              Seven mechanics, <span className={styles.accent}>one habit loop.</span>
            </h2>
          </Reveal>

          <Mechanic
            index={1}
            title="Daily Missions: a reason to return every day."
            body="Players come back to complete new tasks, stay longer chasing mission goals, and feel progress over time."
            without="Player has no reason to return tomorrow."
            withIt="Players return daily to complete tasks and earn rewards."
            visual={
              <PhoneFrame>
                <MissionsPhone />
              </PhoneFrame>
            }
          />

          <Mechanic
            index={2}
            flip
            badge="Only on PLUG2WIN"
            title="Piggy Bank: create sunk cost — players won't leave."
            body="The player invests time filling it; leaving means losing it. Breaking the piggy triggers deposits, and watching the balance grow is addictive."
            without="Nothing holds the player to your brand."
            withIt="The player has something to lose if they leave."
            visual={<PhoneShot src="/product/piggy-bank.png" alt="Piggy bank screen with a golden astronaut pig and a break button" width={411} height={798} />}
          />

          <Mechanic
            index={3}
            title="Scratch Cards: instant dopamine between bets."
            body="Quick entertainment that keeps players on site, delivers wins during losing streaks, and brings them back for the free daily card."
            without="Player sits idle, gets bored, leaves."
            withIt="Quick entertainment keeps the player on site."
            visual={<PhoneShot src="/product/scratch-card.png" alt="Scratch card screen with a one million coin prize pool" />}
          />

          <Mechanic
            index={4}
            flip
            title="Deposit to scratch: a deposit feels like winning."
            body="Players deposit to get a scratch card with a guaranteed reward. Bigger deposits mean better prizes — and they come back to scratch again."
            without="A deposit feels like spending money."
            withIt="A deposit feels like winning a prize."
            visual={<PhoneShot src="/product/scratch-deposit.png" alt="Deposit-to-scratch screen offering a card for a 20 EUR deposit" />}
          />

          <Mechanic
            index={5}
            title="Wheel of Fortune: anticipation, excitement, memory."
            body="Spin for coins or after a deposit — a bigger deposit unlocks a better wheel. Every reward becomes an event players remember."
            without="Bonuses appear silently, no emotion."
            withIt="Every reward is an event."
            visual={<PhoneShot src="/product/wheel.png" alt="Ornate wheel of fortune with prize sectors and a spin button" width={411} height={798} />}
          />

          <Mechanic
            index={6}
            flip
            title="Bonus Store: let players choose their rewards."
            body="Free spins, bonus cash, lootboxes — choosing feels like winning. Tiered pricing drives more activity toward the rewards players actually want."
            without="Same bonus for everyone, low motivation."
            withIt="Players work toward rewards they actually want."
            visual={<PhoneShot src="/product/store.png" alt="Bonus store with free-spin offers priced in coins" />}
          />

          <Mechanic
            index={7}
            title="Lootboxes: mystery rewards players open again and again."
            body="Bronze, Silver, Gold and Mystery boxes — the opening animation turns every reward into an event. Won in missions, spun on the wheel, or bought in the store."
            without="Another flat bonus, forgotten in a second."
            withIt="An unboxing moment that drives deposits and coin spend."
            visual={<PhoneShot src="/product/lootbox.png" alt="Store screen with bronze and silver lootboxes" width={411} height={788} />}
          />
        </div>
      </section>

      {/* coins */}
      <section className={`section ${styles.coinsWrap}`} aria-labelledby="coins-title">
        <div className="container">
          <Reveal>
            <h2 id="coins-title" className={styles.coinsTitle}>
              Coins: a closed economy <span className={styles.accent}>you fully control.</span>
            </h2>
          </Reveal>
          <div className={styles.coinsGrid}>
            <Reveal className={styles.coinCard}>
              <h3>You control value</h3>
              <p>You decide coin value and adjust the economy anytime.</p>
            </Reveal>
            <Reveal delay={90} className={styles.coinCard}>
              <h3>Drive desired actions</h3>
              <p>Players earn coins for actions you want — and spend them only in your store.</p>
            </Reveal>
            <Reveal delay={180} className={styles.coinCard}>
              <h3>Perceived value</h3>
              <p>1000 coins feels bigger than 1 euro — spending behavior without financial risk.</p>
            </Reveal>
          </div>
          <Reveal delay={220}>
            <p className={styles.coinsFoot}>Reward players without real money cost.</p>
          </Reveal>
        </div>
      </section>

      <StatsBand
        title="The habit loop shows up in the money."
        stats={[
          ["+15–66%", "ARPPU · live A/B"],
          ["+13–66%", "Deposits per user"],
          ["+6–46%", "Avg deposit"],
          ["≤ 2 weeks", "Integration, API only"],
        ]}
        note="Live A/B splits on real brands — control vs test, same games, same bonuses. Full tables shared in the demo, brands under NDA. Roadmap: real prizes in store — iPhones, branded merch, gift cards."
      />

      <ModuleCta
        currentSlug="gamification"
        title="See the meta-game running on your brand."
        body="Thirty minutes, your colors, your games — we'll show the bubble, the missions and the store exactly as your players would see them."
      />
    </>
  );
}
