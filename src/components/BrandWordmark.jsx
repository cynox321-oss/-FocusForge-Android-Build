function BrandWordmark({ className = '', showPeriod = true }) {
  return (
    <span
      role="img"
      aria-label="FocusForge"
      className={`inline-flex items-center whitespace-nowrap ${className}`}
    >
      <span aria-hidden="true">F</span>

      {/* The first “o” in FocusForge is a small clock face. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mx-[0.015em] inline-block h-[0.76em] w-[0.76em] shrink-0"
      >
        <circle
          cx="50"
          cy="50"
          r="43"
          stroke="currentColor"
          strokeWidth="8"
        />
        <path
          d="M50 11V18M89 50H82M50 89V82M11 50H18"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.72"
        />
        {/* A simple 10:10 hand position keeps the mark readable at small sizes. */}
        <path
          d="M50 50L31 38M50 50L69 38"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="50" cy="50" r="5.5" fill="var(--accent)" />
      </svg>

      <span aria-hidden="true">cusForge</span>
      {showPeriod && (
        <span aria-hidden="true" className="text-[var(--accent)]">
          .
        </span>
      )}
    </span>
  )
}

export default BrandWordmark
