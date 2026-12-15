export function SearchEmptySketch() {
  return (
    <svg
      viewBox="0 0 120 88"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-22 w-30 text-muted-foreground"
    >
      <rect x="34" y="10" width="56" height="40" rx="4" strokeDasharray="3 3" />
      <rect
        x="22"
        y="22"
        width="56"
        height="40"
        rx="4"
        className="fill-background"
      />
      <path d="M30 34h26M30 42h18M30 50h22" strokeDasharray="2 3" />
      <circle cx="80" cy="60" r="13" className="fill-background" />
      <path d="M74 60h12" />
      <path d="M89.5 69.5 100 80" strokeWidth="2.5" />
    </svg>
  );
}
