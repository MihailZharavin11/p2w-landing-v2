import { Reveal } from "../Reveal";
import styles from "./ProblemShift.module.css";

const SHIFTS: Array<[string, string]> = [
  ["Players visit, bet, leave", "Players play missions, earn rewards, deposit again"],
  ["Bonuses feel like transactions", "Bonuses feel like achievements"],
  ["You react after players churn", "You react before they leave"],
  ["One campaign for everyone", "A personal offer per player"],
  ["Manual, slow campaign launches", "Automated, instant triggers"],
];

export function ProblemShift() {
  return (
    <section className="section" aria-labelledby="shift-title">
      <div className="container">
        <Reveal>
          <p className={styles.stat}>
            <strong>70% of players leave after the first deposit.</strong> Acquisition keeps getting
            more expensive — retention is where the money is.
          </p>
          <h2 id="shift-title" className={styles.title}>
            A plug-in engine that <span className={styles.accent}>changes how players behave.</span>
          </h2>
        </Reveal>

        <ul className={styles.rows} role="list">
          {SHIFTS.map(([before, after], i) => (
            <Reveal as="li" key={before} delay={i * 90} className={styles.row}>
              <span className={styles.before}>{before}</span>
              <span className={styles.arrow} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path d="M4 12h14m0 0-5-5m5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className={styles.after}>{after}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
