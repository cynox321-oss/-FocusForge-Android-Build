import BrandWordmark from './BrandWordmark'

const workspaceParts = [
  { label: 'FOCUS', detail: 'Pomodoro, Deep Work and Stopwatch sessions' },
  { label: 'PLAN', detail: 'Tasks, subjects and daily study goals' },
  { label: 'REFLECT', detail: 'History, analytics and achievements' },
]


function AboutSection({ onStart }) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[var(--border)] px-6 py-24 sm:px-8 md:px-16"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
            A workspace for your next step
          </p>
          <h2
            id="about-heading"
            className="max-w-2xl text-4xl font-medium leading-tight tracking-tight text-[var(--ink)] md:text-6xl"
          >
            Make room for better study habits.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)]">
            FocusForge brings your timer, plans and study history into one
            workspace. Keep your next task clear, choose what to focus on and
            look back at the progress you have made.
          </p>
          <button
            type="button"
            onClick={onStart}
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[var(--ink)] px-7 py-4 text-sm font-medium text-[var(--page)] transition duration-200 hover:-translate-y-0.5 hover:opacity-90"
          >
            Open your workspace <span aria-hidden="true">↗</span>
          </button>
        </div>

        <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
            One place to keep moving
          </p>
          <div className="mt-7 divide-y divide-[var(--border)]">
            {workspaceParts.map((part, index) => (
              <div key={part.label} className="flex items-start gap-5 py-5 first:pt-0 last:pb-0">
                <span className="w-8 shrink-0 pt-0.5 text-xs font-semibold tracking-wider text-[var(--accent)]">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold tracking-[0.12em] text-[var(--ink)]">
                    {part.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                    {part.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex items-center justify-between border-t border-[var(--border)] pt-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">Created by</p>
              <p className="mt-1 text-sm font-semibold text-[var(--ink)]">Karan Kousik</p>
            </div>
            <span className="text-2xl font-semibold tracking-tight text-[var(--ink)]">
              <BrandWordmark />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
