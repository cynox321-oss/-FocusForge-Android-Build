
function formatDuration(seconds) {
  const totalMinutes = Math.floor(seconds / 60)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  if (hours > 0) return `${hours} hr ${minutes} min`
  if (minutes > 0) return `${minutes} min`

  return `${Math.floor(seconds)} sec`
}

function getDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function Analytics({ sessions = [], subjects = [] }) {
  const validSessions = sessions.filter((session) =>
    Number.isFinite(session.durationSeconds) &&
    session.durationSeconds > 0 &&
    Number.isFinite(session.completedAt) &&
    session.completedAt <= Date.now()
  )

  const totalSeconds = validSessions.reduce(
    (total, session) => total + session.durationSeconds,
    0
  )

  const totalSessions = validSessions.length

  const averageSeconds = totalSessions > 0
    ? totalSeconds / totalSessions
    : 0

  // Calculate focus time for the last seven calendar days.
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const dailyTotals = new Map()

  for (const session of validSessions) {
    const sessionDate = new Date(session.completedAt)
    const key = getDateKey(sessionDate)

    dailyTotals.set(
      key,
      (dailyTotals.get(key) || 0) + session.durationSeconds
    )
  }

  const lastSevenDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today)
    date.setDate(today.getDate() - (6 - index))

    const seconds = dailyTotals.get(getDateKey(date)) || 0

    return {
      key: getDateKey(date),
      label: new Intl.DateTimeFormat('en-IN', {
        weekday: 'short',
      }).format(date),
      seconds,
      minutes: Math.round(seconds / 60),
    }
  })

  const maximumDailyMinutes = Math.max(
    1,
    ...lastSevenDays.map((day) => day.minutes)
  )

  // Calculate total study time for each subject.
  const subjectNames = new Map(
    subjects.map((subject) => [subject.id, subject.name])
  )

  const subjectTotals = new Map()

  for (const session of validSessions) {
    const current = subjectTotals.get(session.subjectId) || {
      name: subjectNames.get(session.subjectId) || session.subjectName || 'Archived subject',
      seconds: 0,
    }

    current.seconds += session.durationSeconds
    subjectTotals.set(session.subjectId, current)
  }

  const subjectBreakdown = [...subjectTotals.values()]
    .sort((a, b) => b.seconds - a.seconds)

  return (
    <section
      id="analytics"
      className="space-y-6"
    >
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
          Your performance
        </p>

        <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">
          Study analytics
        </h2>

        <p className="mt-1 text-sm text-[var(--muted)]">
          Understand how your focus time adds up.
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: 'Total focus time',
            value: formatDuration(totalSeconds),
            icon: '◷',
          },
          {
            label: 'Completed sessions',
            value: totalSessions.toLocaleString('en-IN'),
            icon: '✓',
          },
          {
            label: 'Average session',
            value: totalSessions > 0
              ? formatDuration(averageSeconds)
              : '—',
            icon: '◴',
          },
        ].map((item) => (
          <article
            key={item.label}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_4px_16px_#00000006]"
          >
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-[var(--muted)]">
                {item.label}
              </p>

              <span className="text-xl text-[var(--accent)]">
                {item.icon}
              </span>
            </div>

            <p className="text-2xl font-semibold tracking-tight text-[var(--ink)]">
              {item.value}
            </p>
          </article>
        ))}
      </div>

      {/* Weekly activity */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="mb-7">
          <h3 className="font-semibold text-[var(--ink)]">
            Weekly focus activity
          </h3>

          <p className="mt-1 text-sm text-[var(--muted)]">
            Your completed study time over the last seven days.
          </p>
        </div>

        <div className="flex h-44 items-end justify-between gap-2 sm:gap-4">
          {lastSevenDays.map((day) => {
            const height = day.minutes > 0
              ? Math.max(
                  8,
                  (day.minutes / maximumDailyMinutes) * 100
                )
              : 0

            return (
              <div
                key={day.key}
                className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-3"
              >
                <span className="text-[10px] font-medium tabular-nums text-[var(--muted)] sm:text-xs">
                  {day.minutes > 0 ? `${day.minutes}m` : '—'}
                </span>

                <div className="flex h-32 w-full items-end justify-center">
                  <div
                    className="w-full max-w-10 rounded-t-lg bg-[var(--accent)] transition-all duration-700"
                    style={{ height: `${height}%` }}
                    title={`${day.label}: ${formatDuration(day.seconds)}`}
                    aria-label={`${day.label}: ${formatDuration(day.seconds)}`}
                  />
                </div>

                <span className="text-xs text-[var(--muted)]">
                  {day.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Subject breakdown */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <h3 className="font-semibold text-[var(--ink)]">
          Subject breakdown
        </h3>

        <p className="mt-1 text-sm text-[var(--muted)]">
          Where your completed study time has gone.
        </p>

        {subjectBreakdown.length === 0 ? (
          <div className="py-10 text-center">
            <div className="mb-3 text-3xl">📚</div>

            <p className="text-sm font-medium text-[var(--ink)]">
              No subject activity yet
            </p>

            <p className="mt-1 text-xs text-[var(--muted)]">
              Complete a study session to see your subject breakdown.
            </p>
          </div>
        ) : (
          <div className="mt-7 space-y-6">
            {subjectBreakdown.map((subject) => {
              const percentage = totalSeconds > 0
                ? Math.round(
                    (subject.seconds / totalSeconds) * 100
                  )
                : 0

              return (
                <div key={subject.name}>
                  <div className="mb-2 flex justify-between gap-3">
                    <span className="text-sm font-medium text-[var(--ink)]">
                      {subject.name}
                    </span>

                    <span className="text-xs tabular-nums text-[var(--muted)]">
                      {formatDuration(subject.seconds)}
                      {' · '}
                      {percentage}%
                    </span>
                  </div>

                  <div className="h-2.5 overflow-hidden rounded-full bg-[var(--border)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent)] transition-all duration-700"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

export default Analytics
