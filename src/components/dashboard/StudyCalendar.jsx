
import { useMemo, useState } from 'react'

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function getDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60)
  const remaining = minutes % 60

  if (hours === 0) return `${remaining} min`
  if (remaining === 0) return `${hours} hr`

  return `${hours} hr ${remaining} min`
}

function StudyCalendar({ sessions = [] }) {
  const [viewMonth, setViewMonth] = useState(() => {
    const today = new Date()
    return new Date(today.getFullYear(), today.getMonth(), 1)
  })

  const currentMonth = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    1
  )

  const year = viewMonth.getFullYear()
  const month = viewMonth.getMonth()

  const monthlyData = useMemo(() => {
    const totals = new Map()

    sessions.forEach((session) => {
      if (
        !Number.isFinite(session.completedAt) ||
        !Number.isFinite(session.durationSeconds) ||
        session.durationSeconds <= 0 ||
        session.completedAt > Date.now()
      ) {
        return
      }

      const date = new Date(session.completedAt)

      if (
        date.getFullYear() !== year ||
        date.getMonth() !== month
      ) {
        return
      }

      const key = getDateKey(date)

      totals.set(
        key,
        (totals.get(key) || 0) + session.durationSeconds
      )
    })

    const daysInMonth = new Date(year, month + 1, 0).getDate()

    const days = Array.from({ length: daysInMonth }, (_, index) => {
      const date = new Date(year, month, index + 1)
      const key = getDateKey(date)

      return {
        date,
        key,
        day: index + 1,
        minutes: Math.floor((totals.get(key) || 0) / 60),
      }
    })

    return {
      days,
      totalMinutes: days.reduce(
        (total, day) => total + day.minutes,
        0
      ),
      activeDays: days.filter((day) => day.minutes > 0).length,
      bestDay: Math.max(0, ...days.map((day) => day.minutes)),
    }
  }, [sessions, year, month])

  const firstDayOffset = (
    new Date(year, month, 1).getDay() + 6
  ) % 7

  const calendarCells = [
    ...Array(firstDayOffset).fill(null),
    ...monthlyData.days,
  ]

  const paddingCells = (7 - (calendarCells.length % 7)) % 7

  const previousMonth = () => {
    setViewMonth(new Date(year, month - 1, 1))
  }

  const nextMonth = () => {
    const next = new Date(year, month + 1, 1)

    if (next <= currentMonth) {
      setViewMonth(next)
    }
  }

  const canGoForward =
    year < currentMonth.getFullYear() ||
    (
      year === currentMonth.getFullYear() &&
      month < currentMonth.getMonth()
    )

  return (
    <section
      id="study-calendar"
      className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_4px_16px_#00000006] sm:p-8"
    >
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Your consistency
          </p>

          <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">
            Study calendar
          </h2>

          <p className="mt-1 text-sm text-[var(--muted)]">
            Every completed session leaves a mark.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={previousMonth}
            aria-label="Previous month"
            className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] text-[var(--ink)] transition hover:bg-[var(--page)]"
          >
            ←
          </button>

          <span className="min-w-32 text-center text-sm font-semibold text-[var(--ink)]">
            {new Intl.DateTimeFormat('en-IN', {
              month: 'long',
              year: 'numeric',
            }).format(viewMonth)}
          </span>

          <button
            type="button"
            onClick={nextMonth}
            disabled={!canGoForward}
            aria-label="Next month"
            className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] text-[var(--ink)] transition hover:bg-[var(--page)] disabled:cursor-not-allowed disabled:opacity-30"
          >
            →
          </button>
        </div>
      </div>

      {/* Monthly summary */}
      <div className="mb-7 grid grid-cols-3 gap-3">
        {[
          {
            label: 'Focus time',
            value: formatDuration(monthlyData.totalMinutes),
          },
          {
            label: 'Active days',
            value: monthlyData.activeDays,
          },
          {
            label: 'Best day',
            value: formatDuration(monthlyData.bestDay),
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl bg-[var(--page)] p-3"
          >
            <p className="text-base font-semibold text-[var(--ink)] sm:text-lg">
              {item.value}
            </p>

            <p className="mt-1 text-xs text-[var(--muted)]">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      {/* Calendar */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {weekdays.map((weekday) => (
          <div
            key={weekday}
            className="pb-2 text-center text-xs font-medium text-[var(--muted)]"
          >
            {weekday}
          </div>
        ))}

        {calendarCells.map((day, index) => {
          if (!day) {
            return (
              <div
                key={`empty-${index}`}
                className="aspect-square"
              />
            )
          }

          const intensity =
            day.minutes === 0 ? 0 :
            day.minutes <= 15 ? 0.2 :
            day.minutes <= 30 ? 0.4 :
            day.minutes <= 60 ? 0.65 :
            0.9

          const isToday =
            getDateKey(day.date) === getDateKey(new Date())

          return (
            <div
              key={day.key}
              title={`${day.key}: ${formatDuration(day.minutes)}`}
              aria-label={`${day.key}: ${formatDuration(day.minutes)} of recorded focus`}
              className={`relative flex aspect-square min-w-0 flex-col items-center justify-center overflow-hidden rounded-lg border text-xs transition ${
                isToday
                  ? 'border-[var(--accent)]'
                  : 'border-[var(--border)]'
              }`}
            >
              {intensity > 0 && (
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundColor: 'var(--accent)',
                    opacity: intensity,
                  }}
                />
              )}

              <span className="relative z-10 font-medium text-[var(--ink)]">
                {day.day}
              </span>

              {day.minutes > 0 && (
                <span className="relative z-10 mt-0.5 hidden text-[9px] text-[var(--ink)] sm:block">
                  {day.minutes}m
                </span>
              )}
            </div>
          )
        })}

        {Array.from({ length: paddingCells }, (_, index) => (
          <div
            key={`padding-${index}`}
            className="aspect-square"
          />
        ))}
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-[var(--muted)]">
          Less focus
        </span>

        <div className="flex items-center gap-1.5">
          {[0, 0.2, 0.4, 0.65, 0.9].map((opacity) => (
            <span
              key={opacity}
              className="h-3.5 w-3.5 rounded-sm bg-[var(--accent)]"
              style={{ opacity: opacity || 0.12 }}
            />
          ))}
        </div>

        <span className="text-xs text-[var(--muted)]">
          More focus
        </span>
      </div>
    </section>
  )
}

export default StudyCalendar
