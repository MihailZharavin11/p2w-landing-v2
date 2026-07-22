import { DemoCta } from "../DemoCta";
import { Reveal } from "../Reveal";
import styles from "./FinalCta.module.css";

const STEPS = [
  ["Discovery call", "Your goals, players, challenges"],
  ["Team demo", "PLUG2WIN configured for your brand"],
  ["Contract", "Terms, data scope, NDA"],
  ["Setup & integration", "API only — live in up to 2 weeks"],
];

export function FinalCta() {
  return (
    <section className={`section ${styles.wrap}`} aria-labelledby="cta-title">
      <div className="container">
        <Reveal>
          <h2 id="cta-title" className={styles.title}>
            Four steps from here <span className={styles.accent}>to going live.</span>
          </h2>
        </Reveal>

        <ol className={styles.steps}>
          {STEPS.map(([name, desc], i) => (
            <Reveal as="li" key={name} delay={i * 100} className={styles.step}>
              <span className={styles.stepNum} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={styles.stepName}>{name}</span>
              <span className={styles.stepDesc}>{desc}</span>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={200}>
          <div className={styles.ctaRow}>
            <DemoCta className={`btn btn-primary ${styles.bigBtn}`}>
              Book a demo
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M7 17 17 7m0 0H9m8 0v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </DemoCta>
            <span className={styles.ctaNote}>
              30 minutes, on your numbers — calendly.com/plug-2-win/demo
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
