
import { useEffect, useState } from 'react'

function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60)
  const remaining = minutes % 60

  if (hours === 0) return `${remaining} min`
  if (remaining === 0) return `${hours} hr`

  return `${hours} hr ${remaining} min`
}

function DailyGoal({
  goalMinutes = 120,
  todayFocusMinutes = 0,
  onGoalChange,
}) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(String(goalMinutes))

  useEffect(() => {
    setDraft(String(goalMinutes))
  }, [goalMinutes])

  const percentage = goalMinutes > 0
    ? Math.min(100, Math.round(
        (todayFocusMinutes / goalMinutes) * 100
      ))
    : 0

  const remaining = Math.max(
    0,
    goalMinutes - todayFocusMinutes
  )

  const handleSubmit = (event) => {
    event.preventDefault()

    const value = Number(draft)

    if (
      !Number.isInteger(value) ||
      value < 15 ||
      value > 720
    ) {
      return
    }

    onGoalChange?.(value)
    setEditing(false)
  }

  return (
    <section
      id="daily-goal"
      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_4px_16px_#00000006]"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Daily target
          </p>

          <h2 className="text-xl font-semibold text-[var(--ink)]">
            Today's focus goal
          </h2>

          <p className="mt-1 text-sm text-[var(--muted)]">
            Make steady progress, one session at a time.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setEditing(!editing)}
          className="rounded-full border border-[var(--border)] px-4 py-2 text-xs font-medium text-[var(--ink)] transition hover:bg-[var(--page)]"
        >
          {editing ? 'Cancel' : 'Edit goal'}
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 flex flex-wrap items-end gap-3"
        >
          <div className="min-w-0 flex-1">
            <label
              htmlFor="daily-goal-input"
              className="mb-2 block text-sm font-medium text-[var(--ink)]"
            >
              Daily target in minutes
            </label>

            <input
              id="daily-goal-input"
              type="number"
              min="15"
              max="720"
              step="15"
              required
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--page)] px-4 py-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <button
            type="submit"
            className="rounded-xl bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-[var(--page)] transition hover:opacity-80"
          >
            Save goal
          </button>
        </form>
      )}

      <div className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-4xl font-semibold tracking-tight text-[var(--ink)] tabular-nums">
              {percentage}%
            </p>

            <p className="mt-1 text-sm text-[var(--muted)]">
              {formatDuration(todayFocusMinutes)} completed
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm font-semibold text-[var(--ink)]">
              {formatDuration(goalMinutes)}
            </p>

            <p className="mt-1 text-xs text-[var(--muted)]">
              Daily target
            </p>
          </div>
        </div>

        <div
          className="mt-5 h-3 overflow-hidden rounded-full bg-[var(--border)]"
          role="progressbar"
          aria-label="Daily focus goal progress"
          aria-valuemin={0}
          aria-valuemax={goalMinutes}
          aria-valuenow={Math.min(todayFocusMinutes, goalMinutes)}
        >
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-all duration-700"
            style={{ width: `${percentage}%` }}
          />
        </div>

        <p className="mt-4 text-sm text-[var(--muted)]">
          {remaining > 0
            ? `${formatDuration(remaining)} remaining to reach your goal.`
            : 'Daily focus goal completed. Well done!'}
        </p>
      </div>
    </section>
  )
}

export default DailyGoal
