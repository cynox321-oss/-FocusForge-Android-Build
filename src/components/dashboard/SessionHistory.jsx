
const modeLabels = {
  pomodoro: 'Pomodoro',
  deepWork: 'Deep Work',
  stopwatch: 'Stopwatch',
}

function formatDuration(seconds) {
  const totalSeconds = Math.max(0, Math.floor(seconds))
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const remainingSeconds = totalSeconds % 60

  if (hours > 0) {
    return `${hours} hr ${minutes} min`
  }

  if (minutes > 0) {
    return `${minutes} min`
  }

  return `${remainingSeconds} sec`
}

function formatCompletionTime(timestamp) {
  const date = new Date(timestamp)

  if (!Number.isFinite(date.getTime())) {
    return 'Unknown date'
  }

  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}

function SessionHistory({ sessions = [], subjects = [] }) {
  const subjectMap = new Map(
    subjects.map((subject) => [subject.id, subject.name])
  )

  const recentSessions = [...sessions]
    .filter((session) =>
      Number.isFinite(session.durationSeconds) &&
      session.durationSeconds > 0
    )
    .sort((a, b) => b.completedAt - a.completedAt)
    .slice(0, 10)

  return (
    <section
      id="history"
      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_4px_16px_#00000006]"
    >
      <div className="mb-6">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">
          Session history
        </h2>

        <p className="mt-1 text-sm text-[var(--muted)]">
          Your recently completed study sessions.
        </p>
      </div>

      {recentSessions.length === 0 ? (
        <div className="py-10 text-center">
          <div className="mb-4 text-3xl">◷</div>

          <h3 className="font-semibold text-[var(--ink)]">
            Your history starts here
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
            Complete a focus session and your study record will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {recentSessions.map((session) => (
            <article
              key={session.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border)] p-4 transition hover:bg-[var(--page)]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)]/25 text-lg text-[var(--ink)]">
                  ◷
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-[var(--ink)]">
                    {subjectMap.get(session.subjectId) || session.subjectName || 'Archived subject'}
                  </h3>

                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {modeLabels[session.mode] || 'Focus session'}
                    {' · '}
                    {formatCompletionTime(session.completedAt)}
                  </p>
                </div>
              </div>

              <span className="shrink-0 text-sm font-semibold tabular-nums text-[var(--ink)]">
                {formatDuration(session.durationSeconds)}
              </span>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default SessionHistory
