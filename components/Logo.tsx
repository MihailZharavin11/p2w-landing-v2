export function Logo() {
  return (
    <span className="logo" aria-label="PLUG2WIN">
      PLUG
      <svg className="logo-piece" viewBox="0 0 34 34" aria-hidden="true">
        <path
          d="M13 3h8a2 2 0 0 1 2 2v3.1a1 1 0 0 0 1.5.9 4.4 4.4 0 0 1 2.2-.6 4.5 4.5 0 0 1 0 9 4.4 4.4 0 0 1-2.2-.6 1 1 0 0 0-1.5.9V21a2 2 0 0 1-2 2h-3.1a1 1 0 0 0-.9 1.5c.38.65.6 1.4.6 2.2a4.5 4.5 0 0 1-9 0c0-.8.22-1.55.6-2.2a1 1 0 0 0-.9-1.5H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h3.1a1 1 0 0 0 .9-1.5 4.4 4.4 0 0 1-.6-2.2A4.5 4.5 0 0 1 13 2.8Z"
          fill="currentColor"
          transform="translate(1 2)"
        />
        <text x="14.6" y="20.5" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--bg-deep)" fontFamily="var(--font-body)">
          2
        </text>
      </svg>
      WIN
    </span>
  );
}
