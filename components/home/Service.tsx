import { Reveal } from "../Reveal";
import styles from "./Service.module.css";

const MANAGED = ["Setup", "Campaigns", "QA", "Analytics", "Recommendations"];

export function Service() {
  return (
    <section className={`section ${styles.wrap}`} id="service" aria-labelledby="service-title">
      <div className="container">
        <Reveal>
          <h2 id="service-title" className={styles.title}>
            We don&apos;t hand over tools <span className={styles.accent}>and leave.</span>
          </h2>
          <p className={styles.lede}>
            Cheap platforms ship you a flat-pack kit: hire the people, learn the admin, watch the
            bonus cost yourself. PLUG2WIN is the master who does the whole job — you point, we build,
            then we keep operating it with you.
          </p>
        </Reveal>

        <div className={styles.compare}>
          <Reveal className={`${styles.card} ${styles.cardUsual}`}>
            <span className={styles.cardKicker} data-tone="usual">
              The usual way
            </span>
            <p className={styles.cardQuote}>&ldquo;Here&apos;s your admin. Good luck.&rdquo;</p>
            <p className={styles.cardNote}>
              Toolkit handed over — hiring, learning and running it is on you. Who watches the bonus
              cost? Who knows which mechanic fixes which metric?
            </p>
          </Reveal>

          <Reveal delay={120} className={`${styles.card} ${styles.cardManaged}`}>
            <span className={styles.cardKicker} data-tone="managed">
              PLUG2WIN · fully managed
            </span>
            <p className={styles.cardQuote}>Full cycle, run with your team.</p>
            <ul className={styles.managedList} role="list">
              {MANAGED.map((m, i) => (
                <li key={m} style={{ animationDelay: `${i * 0.5}s` }}>
                  {m}
                </li>
              ))}
            </ul>
            <p className={styles.cardNote}>
              Our success team knows which mechanic moves which metric — and runs the economy watch
              daily, so bonus cost never surprises you.
            </p>
          </Reveal>
        </div>

        <Reveal delay={180}>
          <p className={styles.selfService}>
            Prefer self-service? The admin panel, docs and support are included too.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
