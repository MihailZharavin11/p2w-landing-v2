import styles from "./ChurnMini.module.css";

const SEGMENTS = [
  { name: "VIP at risk", value: "145 players", pct: 62, tone: "coral" },
  { name: "Fading regulars", value: "431 players", pct: 44, tone: "gold" },
  { name: "New, low risk", value: "652 players", pct: 18, tone: "brand" },
];

/** Legible HTML/CSS distillation of the churn dashboard — the three numbers a retention team acts on. */
export function ChurnMini() {
  return (
    <div
      className={styles.card}
      role="img"
      aria-label="Churn dashboard: 2,276 players scored daily, 1,380 at high risk, €344,000 of revenue at risk; risk split donut and per-segment risk bars"
    >
      <header className={styles.head}>
        <span className={styles.title}>Churn — at-risk players</span>
        <span className={styles.tag}>refreshed daily</span>
      </header>

      <dl className={styles.kpis}>
        <div>
          <dd>2,276</dd>
          <dt>players scored</dt>
        </div>
        <div>
          <dd className={styles.coral}>1,380</dd>
          <dt>high risk</dt>
        </div>
        <div>
          <dd className={styles.gold}>€344k</dd>
          <dt>revenue at risk</dt>
        </div>
      </dl>

      <div className={styles.body}>
        <div className={styles.donutWrap}>
          <span className={styles.donut} aria-hidden="true">
            <span className={styles.donutHole}>
              <strong>61%</strong>
              <em>high</em>
            </span>
          </span>
          <span className={styles.legend} aria-hidden="true">
            <i data-tone="coral" /> high · <i data-tone="gold" /> medium · <i data-tone="brand" /> low
          </span>
        </div>

        <ul className={styles.segments} role="presentation">
          {SEGMENTS.map((s) => (
            <li key={s.name}>
              <span className={styles.segName}>{s.name}</span>
              <span className={styles.segBar}>
                <span data-tone={s.tone} style={{ width: `${s.pct}%` }} />
              </span>
              <span className={styles.segValue}>{s.value}</span>
            </li>
          ))}
        </ul>
      </div>

      <footer className={styles.foot}>Sort by Revenue at Risk — save the top first.</footer>
    </div>
  );
}
