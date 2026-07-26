export function BlueprintArt({ variant = "gear", className = "" }) {
  const stroke = "var(--color-ember)";
  const dim = "rgba(238,241,236,0.35)";
  const brass = "var(--color-brass)";

  if (variant === "ledger") {
    return (
      <svg viewBox="0 0 320 320" fill="none" className={className}>
        <circle cx="160" cy="160" r="150" stroke={dim} strokeDasharray="2 6" />
        <rect x="90" y="70" width="140" height="180" rx="6" stroke={stroke} strokeWidth="2" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="108" y1={100 + i * 30} x2="212" y2={100 + i * 30} stroke={dim} strokeWidth="1.5" />
        ))}
        <circle cx="212" cy="100" r="5" fill={brass} />
        <circle cx="212" cy="160" r="5" fill={stroke} />
        <text x="108" y="264" fill={brass} fontSize="11" fontFamily="var(--font-data)" letterSpacing="1">
          BALANCE +1,240
        </text>
      </svg>
    );
  }

  if (variant === "crane") {
    return (
      <svg viewBox="0 0 320 320" fill="none" className={className}>
        <circle cx="160" cy="160" r="150" stroke={dim} strokeDasharray="2 6" />
        <line x1="90" y1="250" x2="90" y2="90" stroke={stroke} strokeWidth="2.5" />
        <line x1="90" y1="90" x2="230" y2="90" stroke={stroke} strokeWidth="2.5" />
        <line x1="90" y1="110" x2="230" y2="90" stroke={dim} strokeWidth="1.5" />
        <line x1="200" y1="90" x2="200" y2="150" stroke={brass} strokeWidth="2" strokeDasharray="3 4" />
        <rect x="182" y="150" width="36" height="26" rx="3" stroke={stroke} strokeWidth="2" />
        <line x1="70" y1="250" x2="230" y2="250" stroke={dim} strokeWidth="1.5" />
        <text x="90" y="270" fill={brass} fontSize="11" fontFamily="var(--font-data)" letterSpacing="1">
          BUILD IN PROGRESS
        </text>
      </svg>
    );
  }

  // gear (default)
  return (
    <svg viewBox="0 0 320 320" fill="none" className={className}>
      <circle cx="160" cy="160" r="150" stroke={dim} strokeDasharray="2 6" />
      <circle cx="160" cy="160" r="58" stroke={stroke} strokeWidth="2.5" />
      <circle cx="160" cy="160" r="14" stroke={brass} strokeWidth="2" />
      {Array.from({ length: 10 }).map((_, i) => {
        const angle = (i / 10) * Math.PI * 2;
        const x1 = (160 + Math.cos(angle) * 58).toFixed(2);
        const y1 = (160 + Math.sin(angle) * 58).toFixed(2);
        const x2 = (160 + Math.cos(angle) * 74).toFixed(2);
        const y2 = (160 + Math.sin(angle) * 74).toFixed(2);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth="3" />;
      })}
      <line x1="60" y1="160" x2="102" y2="160" stroke={dim} strokeWidth="1.5" />
      <line x1="218" y1="160" x2="260" y2="160" stroke={dim} strokeWidth="1.5" />
      <text x="106" y="268" fill={brass} fontSize="11" fontFamily="var(--font-data)" letterSpacing="1">
        SPEC REV. 04
      </text>
    </svg>
  );
}
