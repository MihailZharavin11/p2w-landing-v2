import { Reveal } from "../Reveal";
import styles from "./Proof.module.css";

const HEADLINE = [
  { label: "ARPPU", value: "+15–66%" },
  { label: "Deposits per user", value: "+13–66%" },
  { label: "Avg deposit", value: "+6–46%" },
];

const CASES = [
  {
    name: "Brand A",
    scale: "13,600+ players in the split",
    rows: [
      ["Turnover per user", "+20%"],
      ["ARPPU", "+18%"],
      ["Retained players at D30", "+32%"],
    ],
  },
  {
    name: "Brand B",
    scale: "12,200+ players in the split",
    rows: [
      ["Deposits-in per user", "+66%"],
      ["Avg deposit", "+46%"],
      ["ARPPU", "+66%"],
    ],
  },
  {
    name: "Brand C",
    scale: "2,600+ players · newest launch",
    rows: [
      ["Active users", "+34%"],
      ["Retained players at D30", "+50%"],
      ["ARPPU", "+15%"],
    ],
  },
];

export function Proof() {
  return (
    <section className="section" id="proof" aria-labelledby="proof-title">
      <div className="container">
        <Reveal>
          <h2 id="proof-title" className={styles.title}>
            Tested the hard way: <span className={styles.accent}>live A/B splits.</span>
          </h2>
          <p className={styles.lede}>
            28,500+ players · control vs test · same games, same bonuses — the only difference is
            PLUG2WIN. Every single brand: players deposit more and stay longer.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <dl className={styles.band}>
            {HEADLINE.map((h) => (
              <div key={h.label} className={styles.bandItem}>
                <dd>{h.value}</dd>
                <dt className="data-label">{h.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className={styles.cases}>
          {CASES.map((c, i) => (
            <Reveal key={c.name} delay={i * 110} className={styles.case}>
              <header className={styles.caseHead}>
                <h3>{c.name}</h3>
                <span className={styles.caseScale}>{c.scale}</span>
              </header>
              <dl className={styles.ledger}>
                {c.rows.map(([label, value]) => (
                  <div key={label} className={styles.ledgerRow}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <p className={styles.footnote}>
            Brand names under NDA — full A/B tables, including D30 retention, are shared in the demo.
            The same LiveOps engine on casino: +30% Reg→FTD, −13% one-time depositors, +22% deposit
            frequency, −30% bonus cost in a quarter.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
