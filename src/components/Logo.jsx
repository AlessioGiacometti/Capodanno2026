// Loghi ufficiali: public/img/brand/ (rigenerabili con `node scripts/process-logos.mjs`)
export function DayOffLogo({ className = '' }) {
  return (
    <picture>
      <source srcSet="img/brand/dayoff.webp" type="image/webp" />
      <img className={className} src="img/brand/dayoff.png" alt="DAY OFF" width="384" height="383" decoding="async" />
    </picture>
  )
}

export function RandomLogo({ className = '' }) {
  return (
    <picture>
      <source srcSet="img/brand/random.webp" type="image/webp" />
      <img className={className} src="img/brand/random.png" alt="Random Chic" width="280" height="157" decoding="async" />
    </picture>
  )
}

// DAYOFF × Random affiancati
export default function Lockup({ className = '' }) {
  return (
    <span className={`lockup ${className}`}>
      <DayOffLogo className="lockup__dayoff" />
      <span className="lockup__x" aria-hidden="true">×</span>
      <RandomLogo className="lockup__random" />
    </span>
  )
}
