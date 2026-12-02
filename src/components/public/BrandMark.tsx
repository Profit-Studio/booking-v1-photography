/**
 * The studio's mark: a graphite square with a low horizon line and a small amber sun —
 * the light a session is planned around. Abstract on purpose. Decorative.
 */
export function BrandMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="3" fill="#33312E" />
      <rect x="11" y="11" width="42" height="42" fill="none" stroke="#FAFAF8" strokeWidth="2.5" />
      <path d="M11 40h42" stroke="#FAFAF8" strokeWidth="2.5" />
      <circle cx="40" cy="33" r="5" fill="#C08A3E" />
    </svg>
  )
}
