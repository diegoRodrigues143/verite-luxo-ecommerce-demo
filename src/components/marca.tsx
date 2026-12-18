/** Palavra VÉRITÉ e monograma. O wordmark usa a serifada da casa com espaçamento largo. */
export function Logo({ className = "" }: { className?: string }) {
  return <span className={`font-serifa tracking-[0.34em] [margin-right:-0.34em] ${className}`}>VÉRITÉ</span>;
}

export function Monograma({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden fill="none">
      <circle cx="32" cy="32" r="30.5" stroke="currentColor" strokeWidth="0.8" />
      <path d="M19 20h7.5M37.5 20H45M22.5 20 32 46l9.5-26" stroke="currentColor" strokeWidth="1.3" strokeLinecap="square" />
      <path d="M30 14.5 34 12" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
