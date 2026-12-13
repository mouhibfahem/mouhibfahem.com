// Monogramme MF : traits géométriques et curseur de terminal en bleu.
export default function Logo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="8" fill="#FFFFFF" />
      <g fill="none" stroke="#0A1628" strokeWidth="2.6" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M6.5 22.5V9.5l5 7 5-7v13" />
        <path d="M21 22.5V9.5h5.5M21 16h4.5" />
      </g>
      <rect x="21" y="25" width="5.5" height="2" rx="0.5" fill="#4A7CFF" className="logo-caret" />
    </svg>
  );
}
