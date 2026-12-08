
import { useMemo, useState } from 'react'

const DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

const MODES = [
  { value: 'pomodoro', label: 'Pomodoro' },
  { value: 'deepWork', label: 'Deep Work' },
  { value: 'stopwatch', label: 'Stopwatch' },
]

const emptyForm = {
  day: 'Monday',
  subjectId: '',
  topic: '',
  startTime: '16:00',
  durationMinutes: 60,
  mode: 'pomodoro',
}

function toMinutes(time) {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

function getEndTime(startTime, duration) {
  const end = toMinutes(startTime) + duration
  const hours = Math.floor(end / 60)
  const minutes = end % 60

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
}

function formatTime(time) {
  const [hours, minutes] = time.split(':').map(Number)

  return new Intl.DateTimeFormat('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(2000, 0, 1, hours, minutes))
}

function StudyPlanner({
  subjects = [],
  plans = [],
  onAddPlan,
  onUpdatePlan,
  onDeletePlan,
}) {
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  const sortedPlans = useMemo(() => {
    return [...plans].sort((a, b) => {
      const dayDifference =
        DAYS.indexOf(a.day) - DAYS.indexOf(b.day)

      if (dayDifference !== 0) return dayDifference

      return a.startTime.localeCompare(b.startTime)
    })
  }, [plans])

  const openNewForm = () => {
    setEditingId(null)
    setForm({
      ...emptyForm,
      subjectId: subjects[0]?.id || '',
    })
    setError('')
    setShowForm(true)
  }

  const openEditForm = (plan) => {
    setEditingId(plan.id)
    setForm({
      day: plan.day,
      subjectId: plan.subjectId,
      topic: plan.topic || '',
      startTime: plan.startTime,
      durationMinutes: plan.durationMinutes,
      mode: plan.mode,
    })
    setError('')
    setShowForm(true)
  }

  const closeForm = () => {
    setShowForm(false)
    setEditingId(null)
    setForm(emptyForm)
    setError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const duration = Number(form.durationMinutes)
    const start = toMinutes(form.startTime)

    if (!subjects.some((subject) => subject.id === form.subjectId)) {
      setError('Choose a valid subject first.')
      return
    }

    if (
      !Number.isInteger(duration) ||
      duration < 15 ||
      duration > 360
    ) {
      setError('Duration must be between 15 and 360 minutes.')
      return
    }

    if (start + duration > 1440) {
      setError('This study session cannot extend past midnight.')
      return
    }

    const end = start + duration

    const hasOverlap = plans.some((plan) => {
      if (plan.id === editingId || plan.day !== form.day) {
        return false
      }

      const existingStart = toMinutes(plan.startTime)
      const existingEnd = existingStart + Number(plan.durationMinutes)

      return start < existingEnd && end > existingStart
    })

    if (hasOverlap) {
      setError('This time overlaps another planned session.')
      return
    }

    const selectedSubject = subjects.find(
      (subject) => subject.id === form.subjectId
    )

    const payload = {
      day: form.day,
      subjectId: form.subjectId,
      subjectName: selectedSubject.name,
      topic: form.topic.trim(),
      startTime: form.startTime,
      durationMinutes: duration,
      mode: form.mode,
      updatedAt: Date.now(),
    }

    if (editingId) {
      onUpdatePlan?.(editingId, payload)
    } else {
      onAddPlan?.(payload)
    }

    closeForm()
  }

  const handleDelete = (plan) => {
    const confirmed = window.confirm(
      `Delete the ${plan.day} study plan?`
    )

    if (confirmed) {
      onDeletePlan?.(plan.id)

      if (editingId === plan.id) {
        closeForm()
      }
    }
  }

  return (
    <section
      id="study-planner"
      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_4px_16px_#00000006] sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Plan your week
          </p>

          <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">
            Weekly Study Planner
          </h2>

          <p className="mt-1 text-sm text-[var(--muted)]">
            Give every study session a place in your week.
          </p>
        </div>

        <button
          type="button"
          onClick={openNewForm}
          disabled={subjects.length === 0}
          className="rounded-full bg-[var(--ink)] px-4 py-2.5 text-sm font-semibold text-[var(--page)] transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
        >
          + Add study plan
        </button>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-[var(--border)] p-3">
          <p className="text-xs text-[var(--muted)]">Planned sessions</p>
          <p className="mt-1 text-xl font-semibold text-[var(--ink)]">
            {plans.length}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border)] p-3">
          <p className="text-xs text-[var(--muted)]">Study hours</p>
          <p className="mt-1 text-xl font-semibold text-[var(--ink)]">
            {(plans.reduce(
              (total, plan) => total + Number(plan.durationMinutes || 0),
              0
            ) / 60).toFixed(1)}h
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border)] p-3">
          <p className="text-xs text-[var(--muted)]">Active days</p>
          <p className="mt-1 text-xl font-semibold text-[var(--ink)]">
            {new Set(plans.map((plan) => plan.day)).size} / 7
          </p>
        </div>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-4 rounded-xl border border-[var(--border)] bg-[var(--page)] p-4 sm:p-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-[var(--ink)]">
              {editingId ? 'Edit study plan' : 'New study plan'}
            </h3>

            <button
              type="button"
              onClick={closeForm}
              className="rounded-lg px-2 py-1 text-xl text-[var(--muted)] hover:bg-[var(--border)]"
              aria-label="Close form"
            >
              ×
            </button>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
              Subject
            </label>

            <select
              value={form.subjectId}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  subjectId: event.target.value,
                }))
              }
              required
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)]"
            >
              <option value="">Choose a subject</option>

              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
              Topic or chapter
            </label>

            <input
              type="text"
              value={form.topic}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  topic: event.target.value,
                }))
              }
              maxLength={100}
              placeholder="e.g. Chemical Bonding"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
                Weekday
              </label>

              <select
                value={form.day}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    day: event.target.value,
                  }))
                }
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)]"
              >
                {DAYS.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
                Start time
              </label>

              <input
                type="time"
                value={form.startTime}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    startTime: event.target.value,
                  }))
                }
                required
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
                Duration (minutes)
              </label>

              <input
                type="number"
                min="15"
                max="360"
                step="5"
                value={form.durationMinutes}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    durationMinutes: event.target.value,
                  }))
                }
                required
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
                Focus mode
              </label>

              <select
                value={form.mode}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    mode: event.target.value,
                  }))
                }
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)]"
              >
                {MODES.map((mode) => (
                  <option key={mode.value} value={mode.value}>
                    {mode.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-500">
              {error}
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              className="rounded-xl bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-[var(--page)] hover:opacity-80"
            >
              {editingId ? 'Save changes' : 'Create study plan'}
            </button>

            <button
              type="button"
              onClick={closeForm}
              className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface)]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {subjects.length === 0 && (
        <div className="mt-5 rounded-xl border border-dashed border-[var(--border)] p-5 text-center">
          <p className="text-sm font-semibold text-[var(--ink)]">
            Add a subject first
          </p>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Your study plans need a subject to organise them.
          </p>
        </div>
      )}

      <div className="mt-6 space-y-5">
        {DAYS.map((day) => {
          const dayPlans = sortedPlans.filter(
            (plan) => plan.day === day
          )

          return (
            <div key={day}>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[var(--ink)]">
                  {day}
                </h3>

                <span className="text-xs text-[var(--muted)]">
                  {dayPlans.length} {dayPlans.length === 1 ? 'session' : 'sessions'}
                </span>
              </div>

              {dayPlans.length === 0 ? (
                <p className="rounded-xl border border-dashed border-[var(--border)] px-4 py-3 text-xs text-[var(--muted)]">
                  No study sessions planned.
                </p>
              ) : (
                <div className="space-y-2">
                  {dayPlans.map((plan) => {
                    const subject = subjects.find(
                      (item) => item.id === plan.subjectId
                    )

                    const subjectName =
                      subject?.name || plan.subjectName || 'Archived subject'

                    const modeLabel =
                      MODES.find((mode) => mode.value === plan.mode)?.label ||
                      'Pomodoro'

                    return (
                      <div
                        key={plan.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--page)] p-4"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-[var(--ink)]">
                            {subjectName}
                          </p>

                          {plan.topic && (
                            <p className="mt-0.5 text-sm text-[var(--muted)]">
                              {plan.topic}
                            </p>
                          )}

                          <p className="mt-1 text-xs text-[var(--muted)]">
                            {formatTime(plan.startTime)} – {formatTime(getEndTime(plan.startTime, Number(plan.durationMinutes)))}
                            {' · '}
                            {plan.durationMinutes} min
                            {' · '}
                            {modeLabel}
                          </p>
                        </div>

                        <div className="flex shrink-0 gap-2">
                          <button
                            type="button"
                            onClick={() => openEditForm(plan)}
                            className="rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)]"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(plan)}
                            className="rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium text-red-500 hover:bg-[var(--surface)]"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default StudyPlanner
