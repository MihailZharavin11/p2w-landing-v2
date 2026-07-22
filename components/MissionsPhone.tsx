import styles from "./MissionsPhone.module.css";

type Mission = {
  name: string;
  note: string;
  done: number;
  goal: number;
  reward: string;
  complete?: boolean;
};

const MISSIONS: Mission[] = [
  { name: "Hit a 10× multiplier", note: "Any slot counts", done: 3, goal: 3, reward: "2,000", complete: true },
  { name: "Spin 50 rounds today", note: "Resets at midnight", done: 34, goal: 50, reward: "1,500" },
  { name: "Win 5 rounds in a row", note: "Live casino included", done: 2, goal: 5, reward: "2,500" },
  { name: "Try a new game", note: "Fresh releases only", done: 0, goal: 1, reward: "800" },
];

const THUMB_ICONS = [
  /* target */ <svg key="t" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="3.5" fill="currentColor" /></svg>,
  /* dice */ <svg key="d" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="9" r="1.6" fill="currentColor" /><circle cx="15" cy="15" r="1.6" fill="currentColor" /></svg>,
  /* bolt */ <svg key="b" viewBox="0 0 24 24"><path d="M13 3 5 13.5h5L11 21l8-10.5h-5L13 3Z" fill="currentColor" /></svg>,
  /* star */ <svg key="s" viewBox="0 0 24 24"><path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 5.9L12 16.4l-5.3 2.9 1.2-5.9L3.4 9.3l6-.7L12 3Z" fill="currentColor" /></svg>,
];

/** Live HTML/CSS rebuild of the gamification Missions screen — no raster, no placeholder copy. */
export function MissionsPhone({ className = "" }: { className?: string }) {
  return (
    <div
      className={`${styles.screen} ${className}`}
      role="img"
      aria-label="Missions screen of the gamification widget: daily missions with progress bars and coin rewards, in the operator's own UI"
    >
      <header className={styles.topbar}>
        <span className={styles.chip}>
          <span className={styles.coin} aria-hidden="true" />
          2,000
        </span>
        <span className={styles.chipMuted}>5d : 48h : 34m</span>
        <span className={styles.close} aria-hidden="true">
          ×
        </span>
      </header>

      <div className={styles.banner}>
        <strong>Missions</strong>
        <span>Complete missions, earn rewards</span>
      </div>

      <ul className={styles.list} role="presentation">
        {MISSIONS.map((m, i) => {
          const pct = Math.round((m.done / m.goal) * 100);
          return (
            <li key={m.name} className={styles.row}>
              <span className={styles.thumb} data-tone={i % 4}>
                {THUMB_ICONS[i % 4]}
              </span>
              <span className={styles.copy}>
                <span className={styles.name}>{m.name}</span>
                <span className={styles.note}>{m.note}</span>
                <span className={styles.progress}>
                  <span className={styles.bar}>
                    <span style={{ width: `${pct}%` }} data-done={m.complete} />
                  </span>
                  <span className={styles.count}>
                    {m.done}/{m.goal}
                  </span>
                </span>
              </span>
              <span className={styles.side}>
                <span className={m.complete ? styles.collect : styles.play}>
                  {m.complete ? "Collect" : "Play"}
                </span>
                <span className={styles.reward}>
                  <span className={styles.coinSmall} aria-hidden="true" />
                  {m.reward}
                </span>
              </span>
            </li>
          );
        })}
      </ul>

      <footer className={styles.tabbar}>
        <span data-active="true">Missions</span>
        <span>Store</span>
        <span>Scratch</span>
        <span className={styles.fab} aria-hidden="true">
          <svg viewBox="0 0 34 34" width="17" height="17">
            <path
              d="M13 3h8a2 2 0 0 1 2 2v3.1a1 1 0 0 0 1.5.9 4.4 4.4 0 0 1 2.2-.6 4.5 4.5 0 0 1 0 9 4.4 4.4 0 0 1-2.2-.6 1 1 0 0 0-1.5.9V21a2 2 0 0 1-2 2h-3.1a1 1 0 0 0-.9 1.5c.38.65.6 1.4.6 2.2a4.5 4.5 0 0 1-9 0c0-.8.22-1.55.6-2.2a1 1 0 0 0-.9-1.5H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h3.1a1 1 0 0 0 .9-1.5 4.4 4.4 0 0 1-.6-2.2A4.5 4.5 0 0 1 13 2.8Z"
              fill="currentColor"
              transform="translate(1 2)"
            />
          </svg>
        </span>
      </footer>
    </div>
  );
}
