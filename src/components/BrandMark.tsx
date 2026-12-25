export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="2" y="5" width="28" height="25" rx="4" fill="var(--brand-mark-bg)" />
      <polygon points="6,5 11,5 6,1" fill="var(--brand-mark-bg)" />
      <polygon points="26,5 21,5 26,1" fill="var(--brand-mark-bg)" />
      <rect x="7" y="13" width="10" height="3" rx="1" fill="var(--brand-mark-fg)" />
      <rect x="7" y="19" width="10" height="3" rx="1" fill="var(--brand-mark-fg)" />
      <polygon points="20,23 23.5,23 26,12 22.5,12" fill="var(--accent)" />
    </svg>
  );
}
