
import { useState } from 'react'

function SubjectManager({ subjects = [], onAddSubject, onDeleteSubject }) {
  const [name, setName] = useState('')
  const [target, setTarget] = useState('300')
  const [isAdding, setIsAdding] = useState(false)
  const [formError, setFormError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    const cleanName = name.trim()
    const targetMinutes = Number(target)

    if (!cleanName || !Number.isFinite(targetMinutes) || targetMinutes <= 0 || targetMinutes > 10080) {
      setFormError('Enter a subject name and a weekly target from 1 to 10,080 minutes.')
      return
    }

    if (subjects.some(
      (subject) => subject.name.toLowerCase() === cleanName.toLowerCase()
    )) {
      setFormError('That subject already exists. Choose a different name.')
      return
    }

    onAddSubject?.({
      name: cleanName,
      targetMinutes,
      completedMinutes: 0,
    })

    setName('')
    setTarget('300')
    setFormError('')
    setIsAdding(false)
  }

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-[var(--ink)]">
            Manage subjects
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Organise your study schedule.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (isAdding) {
              setName('')
              setTarget('300')
            }
            setIsAdding(!isAdding)
            setFormError('')
          }}
          className="rounded-full bg-[var(--ink)] px-4 py-2.5 text-sm font-medium text-[var(--page)] transition hover:opacity-80"
        >
          {isAdding ? 'Cancel' : '+ Add subject'}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="mb-6 space-y-4">
          <div>
            <label htmlFor="subject-name" className="mb-2 block text-sm font-medium text-[var(--ink)]">
              Subject name
            </label>
            <input
              id="subject-name"
              value={name}
              onChange={(event) => {
                setName(event.target.value)
                setFormError('')
              }}
              placeholder="e.g. Physics"
              maxLength={40}
              required
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--page)] px-4 py-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <label htmlFor="subject-target" className="mb-2 block text-sm font-medium text-[var(--ink)]">
              Weekly target (minutes)
            </label>
            <input
              id="subject-target"
              type="number"
              min="1"
              max="10080"
              value={target}
              onChange={(event) => {
                setTarget(event.target.value)
                setFormError('')
              }}
              required
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--page)] px-4 py-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
            <p className="mt-1 text-xs text-[var(--muted)]">
              Example: 300 minutes = 5 hours per week.
            </p>
          </div>

          {formError && <p role="alert" className="text-sm text-red-500">{formError}</p>}

          <button
            type="submit"
            className="w-full rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#0f1d07] transition hover:opacity-85"
          >
            Create subject
          </button>
        </form>
      )}

      <div className="space-y-3">
        {subjects.length === 0 ? (
          <p className="rounded-xl bg-[var(--page)] px-4 py-6 text-center text-sm text-[var(--muted)]">
            No subjects added yet.
          </p>
        ) : (
          subjects.map((subject) => (
            <div
              key={subject.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] p-4"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[var(--ink)]">
                  {subject.name}
                </p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Weekly target: {subject.targetMinutes} minutes
                </p>
              </div>

              <button
                type="button"
                onClick={() => onDeleteSubject?.(subject.id)}
                aria-label={`Delete ${subject.name}`}
                className="rounded-lg px-3 py-2 text-sm text-[var(--muted)] transition hover:bg-red-500/10 hover:text-red-500"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default SubjectManager
