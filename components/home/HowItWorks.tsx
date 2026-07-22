import { Reveal } from "../Reveal";
import styles from "./HowItWorks.module.css";

const ENGINE_CHIPS = ["Missions", "Offers", "Tournaments", "Sport", "Analytics"];

export function HowItWorks() {
  return (
    <section className="section" id="how-it-works" aria-labelledby="how-title">
      <div className="container">
        <Reveal>
          <h2 id="how-title" className={styles.title}>
            Plugs on top. <span className={styles.accent}>Players never leave your UI.</span>
          </h2>
          <p className={styles.lede}>
            Your platform streams basic events. Our engine decides. Rewards land through your own
            bonus API — players only ever see your brand.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className={styles.diagram} role="img" aria-label="How PLUG2WIN works: your platform sends deposit, bet and session events to the PLUG2WIN engine; the engine runs missions, offers, tournaments, sport and analytics; rewards flow back to your player through your bonus API, and the loop repeats.">
            {/* Node 1 */}
            <div className={styles.node}>
              <span className={styles.nodeKicker}>Your platform</span>
              <span className={styles.nodeBody}>deposits · bets · sessions</span>
              <span className={styles.nodeFoot}>tokenized IDs — zero PII</span>
            </div>

            {/* connector 1 */}
            <div className={styles.connector} aria-hidden="true">
              <span className={styles.wire} />
              <span className={styles.pulse} />
              <span className={styles.pulse} data-second />
              <span className={styles.wireLabel}>events</span>
            </div>

            {/* Node 2 — the engine */}
            <div className={`${styles.node} ${styles.engine}`}>
              <span className={styles.nodeKicker} data-engine>
                PLUG2WIN engine
              </span>
              <span className={styles.chips}>
                {ENGINE_CHIPS.map((c, i) => (
                  <span key={c} className={styles.chip} style={{ animationDelay: `${i * 0.55}s` }}>
                    {c}
                  </span>
                ))}
              </span>
              <span className={styles.nodeFoot}>segments · churn &amp; LTV · retention loop</span>
            </div>

            {/* connector 2 */}
            <div className={styles.connector} aria-hidden="true">
              <span className={styles.wire} />
              <span className={styles.pulse} data-gold />
              <span className={styles.pulse} data-gold data-second />
              <span className={styles.wireLabel}>rewards</span>
            </div>

            {/* Node 3 */}
            <div className={styles.node}>
              <span className={styles.nodeKicker}>Your player</span>
              <span className={styles.nodeBody}>widget in your UI, your brand only</span>
              <span className={styles.nodeFoot}>free spins · bonus cash · deposit bonus</span>
            </div>

            {/* return loop */}
            <div className={styles.loop} aria-hidden="true">
              <svg viewBox="0 0 1000 60" preserveAspectRatio="none" className={styles.loopSvg}>
                <path d="M990 0 V28 Q990 48 970 48 H30 Q10 48 10 28 V0" fill="none" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="5 7" />
              </svg>
              <span className={styles.loopLabel}>the player comes back — the loop repeats</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className={styles.facts}>
            <span>Up to 2 weeks to go live</span>
            <span aria-hidden="true">·</span>
            <span>API only</span>
            <span aria-hidden="true">·</span>
            <span>No platform changes</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
