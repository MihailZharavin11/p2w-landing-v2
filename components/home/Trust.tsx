import { Reveal } from "../Reveal";
import styles from "./Trust.module.css";

export function Trust() {
  return (
    <section className="section" aria-labelledby="trust-title">
      <div className={`container ${styles.grid}`}>
        <Reveal>
          <div>
            <h2 id="trust-title" className={styles.title}>
              Zero PII. <span className={styles.accent}>Your data stays yours.</span>
            </h2>
            <ul className={styles.list} role="list">
              <li>
                <strong>No sensitive data.</strong> We never receive names, emails, phones or payment
                details.
              </li>
              <li>
                <strong>Tokenized events only.</strong> Anonymized player IDs and behavioral events.
              </li>
              <li>
                <strong>Nothing to breach.</strong> No sensitive data on our side = no breach risk.
              </li>
              <li>
                <strong>Built for regulated markets.</strong> MGA / UKGC-grade data protection
                standards.
              </li>
            </ul>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className={styles.stackCard}>
            <h3 className={styles.stackTitle}>Will it run on your stack?</h3>
            <div className={styles.stackNative}>
              <span className="data-label">Native integrations</span>
              <span className={styles.stackNames}>SoftSwiss · TrueLabel</span>
              <span className={styles.stackNote}>Already integrated — live in up to 2 weeks, API only.</span>
            </div>
            <div className={styles.stackChecks}>
              <span className="data-label">Any other platform — check two things</span>
              <div className={styles.check}>
                <span className={styles.checkNum} aria-hidden="true">
                  1
                </span>
                <p>
                  <strong>Bonus API.</strong> You can grant free spins, bonus cash or deposit bonuses
                  programmatically.
                </p>
              </div>
              <div className={styles.check}>
                <span className={styles.checkNum} aria-hidden="true">
                  2
                </span>
                <p>
                  <strong>Event streaming.</strong> Real-time player events: deposits, bets, sessions
                  (e.g. Kafka or RabbitMQ).
                </p>
              </div>
            </div>
            <p className={styles.stackFoot}>Both boxes ticked? We can go live in weeks.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
