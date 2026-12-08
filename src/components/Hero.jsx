import { useEffect, useState } from 'react'
function Hero({ onStart }) {
  // Live local clock
  const [clockTime, setClockTime] = useState(() => new Date())

  useEffect(() => {
    const clockInterval = window.setInterval(() => {
      setClockTime(new Date())
    }, 1000)

    return () => window.clearInterval(clockInterval)
  }, [])

  // Calculate clock hand angles
  const seconds = clockTime.getSeconds()
  const minutes = clockTime.getMinutes()
  const hours = clockTime.getHours() % 12

  const secondAngle = seconds * 6
  const minuteAngle = minutes * 6 + seconds * 0.1
  const hourAngle = hours * 30 + minutes * 0.5 + seconds / 120

  return (
    <main
      id="home"
      className="mx-auto grid min-h-[auto] max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 sm:px-8 md:px-16 lg:min-h-[78vh] lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 xl:gap-12"
    >
      {/* Hero content */}
      <div className="relative z-10">
        <p className="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
          Study. Earn. Rise.
        </p>

        <h1 className="max-w-3xl text-5xl font-medium leading-[1.08] tracking-tight md:text-7xl">
          Make focus your
          <br />
          greatest advantage.
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
          Turn focused study sessions into XP, achievements and real progress.
          Every session counts.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={onStart}
            className="rounded-full bg-[var(--ink)] px-7 py-4 text-[var(--page)] transition hover:opacity-80"
          >
            Start your journey ↗
          </button>

          <a
            href="#features"
            className="rounded-full border border-[var(--border)] px-7 py-4 transition hover:bg-[var(--surface)]"
          >
            Explore the experience ↓
          </a>
        </div>
      </div>

      {/* Decorative live analog clock */}
      <div
        className="clock-artwork relative mx-auto flex w-full max-w-[290px] items-center justify-center sm:max-w-[340px] lg:max-w-[390px]"
        aria-hidden="true"
      >
        <div className="absolute inset-8 rounded-full bg-[var(--accent)] opacity-[0.06] blur-3xl" />

        <svg
          viewBox="0 0 420 420"
          className="relative w-full overflow-visible transition-transform duration-700 hover:rotate-3"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle outer orbit */}
          <circle
            cx="210"
            cy="210"
            r="198"
            stroke="var(--accent)"
            strokeWidth="1"
            strokeOpacity="0.2"
            strokeDasharray="2 10"
          />

          {/* Accent marker */}
          <circle
            cx="350"
            cy="70"
            r="4"
            fill="var(--accent)"
          />

          {/* Outer clock face */}
          <circle
            cx="210"
            cy="210"
            r="184"
            fill="var(--surface)"
            stroke="var(--ink)"
            strokeWidth="2"
            strokeOpacity="0.75"
          />

          <circle
            cx="210"
            cy="210"
            r="171"
            stroke="var(--ink)"
            strokeOpacity="0.12"
          />

          {/* Clock markings */}
          {Array.from({ length: 60 }, (_, index) => (
            <line
              key={index}
              x1="210"
              y1="38"
              x2="210"
              y2={index % 5 === 0 ? 59 : 48}
              stroke="var(--ink)"
              strokeWidth={index % 5 === 0 ? 2.5 : 1}
              strokeOpacity={index % 5 === 0 ? 0.9 : 0.35}
              strokeLinecap="round"
              transform={`rotate(${index * 6} 210 210)`}
            />
          ))}

          {/* Main clock numerals */}
          <g
            fill="var(--ink)"
            fontSize="17"
            fontWeight="600"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            <text x="210" y="84">12</text>
            <text x="337" y="210">3</text>
            <text x="210" y="337">6</text>
            <text x="83" y="210">9</text>
          </g>

          {/* Hour hand */}
          <g transform={`rotate(${hourAngle} 210 210)`}>
            <path
              d="M210 210 L210 112"
              stroke="var(--ink)"
              strokeWidth="9"
              strokeLinecap="round"
            />
          </g>

          {/* Minute hand */}
          <g transform={`rotate(${minuteAngle} 210 210)`}>
            <path
              d="M210 210 L210 75"
              stroke="var(--ink)"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>

          {/* Second hand */}
          <g transform={`rotate(${secondAngle} 210 210)`}>
            <path
              d="M210 225 L210 60"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>

          {/* Centre pin */}
          <circle
            cx="210"
            cy="210"
            r="9"
            fill="var(--accent)"
          />

          <circle
            cx="210"
            cy="210"
            r="3.5"
            fill="var(--ink)"
          />
        </svg>

        {/* Clock caption */}
        <div className="absolute -bottom-2 right-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 shadow-[0_4px_16px_#00000008]">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
            Every minute matters.
          </span>
        </div>
      </div>
    </main>
  )
}

export default Hero
