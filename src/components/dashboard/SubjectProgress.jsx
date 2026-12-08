
function formatMinutes(minutes) {
  const hours = Math.floor(minutes / 60)
  const remaining = minutes % 60

  if (hours === 0) return `${remaining} min`
  if (remaining === 0) return `${hours} hr`

  return `${hours} hr ${remaining} min`
}

function SubjectProgress({ subjects = [] }) {
  return (
    <section id="subjects">
      <div className="mb-5">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">
          Subject progress
        </h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Keep every subject moving forward.
        </p>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_4px_16px_#00000006]">
        {subjects.length === 0 ? (
          <div className="py-10 text-center">
            <div className="mb-4 text-3xl">📚</div>
            <h3 className="font-semibold text-[var(--ink)]">
              Your subjects start here
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
              Add your subjects and study targets to see your progress here.
            </p>
          </div>
        ) : (
          <div className="space-y-7">
            {subjects.map((subject) => {
              const completed = Math.max(
                0,
                Number(subject.completedMinutes) || 0
              )

              const target = Math.max(
                0,
                Number(subject.targetMinutes) || 0
              )

              const percentage = target > 0
                ? Math.min(100, Math.round((completed / target) * 100))
                : 0

              return (
                <article key={subject.id || subject.name}>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-medium text-[var(--ink)]">
                      {subject.name}
                    </h3>

                    <span className="text-xs font-medium tabular-nums text-[var(--muted)]">
                      {formatMinutes(completed)}
                      {' / '}
                      {formatMinutes(target)}
                    </span>
                  </div>

                  <div
                    className="h-2.5 overflow-hidden rounded-full bg-[var(--border)]"
                    role="progressbar"
                    aria-label={`${subject.name} progress`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={percentage}
                  >
                    <div
                      className="h-full rounded-full bg-[var(--accent)] transition-all duration-700"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <p className="mt-2 text-right text-xs text-[var(--muted)]">
                    {target > 0 ? `${percentage}% of target` : 'No target set'}
                  </p>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

export default SubjectProgress
