
const metrics = [
  {
    key: 'focusMinutes',
    label: "Today's Focus",
    icon: '◷',
    description: 'Time spent in completed sessions',
    format: (value) => {
      const hours = Math.floor(value / 60)
      const minutes = value % 60

      if (hours === 0) return `${minutes} min`
      if (minutes === 0) return `${hours} hr`

      return `${hours} hr ${minutes} min`
    },
  },
  {
    key: 'focusPoints',
    label: 'Focus Points',
    icon: '✦',
    description: 'Earned through rewarded study time',
    format: (value) => value.toLocaleString('en-IN'),
  },
  {
    key: 'level',
    label: 'Current Level',
    icon: '↗',
    description: 'Your FocusForge level',
    format: (value) => `Level ${value}`,
  },
  {
    key: 'streak',
    label: 'Study Streak',
    icon: '♨',
    description: 'Consecutive active study days',
    format: (value) => `${value} days`,
  },
]

function FocusOverview({
  stats = {
    focusMinutes: 0,
    focusPoints: 0,
    level: 1,
    streak: 0,
    levelXP: 0,
    xpToNextLevel: 100,
  },
}) {
  const hasLevelProgress =
    Number.isFinite(stats.levelXP) &&
    Number.isFinite(stats.xpToNextLevel)

  const levelThreshold =
    hasLevelProgress
      ? stats.levelXP + stats.xpToNextLevel
      : 0

  const levelPercentage =
    levelThreshold > 0
      ? Math.min(100, (stats.levelXP / levelThreshold) * 100)
      : 0

  return (
    <section aria-label="Study overview">
      <div className="mb-5">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">
          Your progress
        </h2>

        <p className="mt-1 text-sm text-[var(--muted)]">
          Your study activity, at a glance.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const value = stats[metric.key]
          const hasValue = Number.isFinite(value)

          return (
            <article
              key={metric.key}
              className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_4px_16px_#00000006] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="text-sm font-medium text-[var(--muted)]">
                  {metric.label}
                </span>

                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--accent-soft)]/25 text-lg text-[var(--accent)]">
                  {metric.icon}
                </span>
              </div>

              <p className="text-3xl font-semibold tracking-tight text-[var(--ink)]">
                {hasValue ? metric.format(value) : '—'}
              </p>

              <p className="mt-2 text-xs text-[var(--muted)]">
                {hasValue
                  ? metric.description
                  : 'Complete a session to start tracking'}
              </p>

              {metric.key === 'level' && hasValue && hasLevelProgress && (
                <div className="mt-5">
                  <div
                    className="h-2 overflow-hidden rounded-full bg-[var(--border)]"
                    role="progressbar"
                    aria-label="XP progress to next level"
                    aria-valuemin={0}
                    aria-valuemax={levelThreshold}
                    aria-valuenow={stats.levelXP}
                  >
                    <div
                      className="h-full rounded-full bg-[var(--accent)] transition-all duration-700 ease-out"
                      style={{
                        width: `${levelPercentage}%`,
                      }}
                    />
                  </div>

                  <div className="mt-2 flex justify-between gap-2 text-xs text-[var(--muted)]">
                    <span>
                      {stats.levelXP} / {levelThreshold} XP
                    </span>

                    <span>
                      {stats.xpToNextLevel} XP left
                    </span>
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default FocusOverview
