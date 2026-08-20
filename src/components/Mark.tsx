export function Mark({ className, invert = false }: { className?: string | undefined; invert?: boolean | undefined }) {
  const a = invert ? "#FFFFFF" : "#0D4587";
  const b = invert ? "rgba(255,255,255,0.55)" : "#2879CF";
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden focusable="false">
      <path d="M3 24C9 24 11 8 17 8c5 0 7 7 12 7" stroke={a} strokeWidth="2.4" fill="none" strokeLinecap="square" />
      <path d="M3 12c6 0 8 12 14 12 5 0 7-5 12-5" stroke={b} strokeWidth="2.4" fill="none" strokeLinecap="square" />
    </svg>
  );
}

export function Wordmark({ invert = false }: { invert?: boolean | undefined }) {
  return (
    <span className="flex items-center gap-2.5">
      <Mark className="h-7 w-7 shrink-0" invert={invert} />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={`text-[0.95rem] font-bold tracking-[-0.02em] ${invert ? "text-white" : "text-ink"}`}
        >
          CROSSWIND
        </span>
        <span
          className={`mt-1 text-[0.5rem] font-semibold tracking-[0.24em] ${invert ? "text-white/55" : "text-muted-foreground"}`}
        >
          MANAGEMENT SERVICES
        </span>
      </span>
    </span>
  );
}
