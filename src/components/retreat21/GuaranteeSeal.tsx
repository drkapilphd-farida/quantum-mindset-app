import { useId } from 'react'

// "Money-back Guarantee" seal — pure SVG, no images.
export function GuaranteeSeal({ label }: { label: string }): React.JSX.Element {
  const pathId = useId()
  const ring = `${label.toUpperCase()} • ${label.toUpperCase()} • `
  return (
    <svg viewBox="0 0 240 240" role="img" aria-label={label} className="h-auto w-full max-w-[250px] drop-shadow-[0_18px_40px_rgba(232,163,61,0.25)]">
      <defs>
        <path id={pathId} d="M120,120 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0" />
        <radialGradient id={`${pathId}-g`} cx="50%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#f5c46b" />
          <stop offset="100%" stopColor="#d18e28" />
        </radialGradient>
      </defs>
      {/* scalloped outer edge */}
      <g fill="#d9972f">
        {Array.from({ length: 24 }, (_, i) => (
          <circle key={i} cx={(120 + 112 * Math.cos((i * 2 * Math.PI) / 24)).toFixed(2)} cy={(120 + 112 * Math.sin((i * 2 * Math.PI) / 24)).toFixed(2)} r="9" />
        ))}
      </g>
      <circle cx="120" cy="120" r="112" fill={`url(#${pathId}-g)`} />
      <circle cx="120" cy="120" r="104" fill="none" stroke="#12153a" strokeWidth="1.5" strokeDasharray="2 5" opacity="0.5" />
      <circle cx="120" cy="120" r="70" fill="#12153a" />
      <circle cx="120" cy="120" r="64" fill="none" stroke="#e8a33d" strokeWidth="1.5" />
      <text fontSize="15" fontWeight="700" letterSpacing="3.2" fill="#12153a" fontFamily="var(--font-homepage-sans), system-ui, sans-serif">
        <textPath href={`#${pathId}`} startOffset="0">
          {ring}
        </textPath>
      </text>
      <text x="120" y="130" textAnchor="middle" fontSize="24" fontWeight="600" fill="#f5c46b" fontFamily="var(--font-r21-fraunces), Georgia, serif">
        MONEY-BACK
      </text>
      <text x="120" y="154" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="2.5" fill="#f5f1e8" fontFamily="var(--font-homepage-sans), system-ui, sans-serif">
        GUARANTEE
      </text>
      <path d="M96 100 l9 9 l17 -19" fill="none" stroke="#e8a33d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" transform="translate(6,-10)" />
    </svg>
  )
}
