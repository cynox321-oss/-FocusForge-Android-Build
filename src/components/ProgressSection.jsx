import BrandWordmark from './BrandWordmark'

const progressSteps = [
  {
    number: '01',
    title: 'Complete a focus session',
    description: 'Choose Pomodoro, Deep Work or Stopwatch and give one subject your attention.',
  },
  {
    number: '02',
    title: 'Earn points and XP',
    description: 'Eligible completed study time adds Focus Points and experience toward your next level.',
  },
  {
    number: '03',
    title: 'See your consistency grow',
    description: 'Use quests, achievements, streaks and study history to recognise your progress.',
  },
]

function ProgressSection() {
  return (
    <section
      id="progress"
      aria-labelledby="progress-heading"
      className="border-t border-[var(--border)] px-6 py-24 sm:px-8 md:px-16"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-20">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
            Progress you can see
          </p>
          <h2
            id="progress-heading"
            className="max-w-2xl text-4xl font-medium leading-tight tracking-tight text-[var(--ink)] md:text-6xl"
          >
            Turn focused time into lasting momentum.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)]">
            FocusForge connects the time you spend studying with rewards and a
            clear record of what you have completed. Small sessions become
            visible steps forward.
          </p>

          <div className="mt-10 space-y-6">
            {progressSteps.map((step) => (
              <article key={step.number} className="flex gap-5">
                <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--border)] text-xs font-semibold tracking-wider text-[var(--accent)]">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-base font-semibold tracking-tight text-[var(--ink)]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-[var(--muted)]">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-7 shadow-[0_20px_70px_#0000000a] sm:p-9">
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[var(--accent)] opacity-[0.08] blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                The reward system
              </p>
              <span className="rounded-full border border-[var(--border)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                <BrandWordmark showPeriod={false} />
              </span>
            </div>

            <div className="mt-9 rounded-2xl border border-[var(--border)] bg-[var(--page)] p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--accent-soft)]/20 text-xl text-[var(--accent)]">
                  ◷
                </span>
                <div>
                  <p className="text-sm font-semibold text-[var(--ink)]">Focused study time</p>
                  <p className="mt-0.5 text-xs text-[var(--muted)]">Complete a session of at least one minute</p>
                </div>
              </div>
              <div className="my-5 flex items-center gap-3 pl-5 text-[var(--accent)]" aria-hidden="true">
                <span className="h-7 border-l border-dashed border-[var(--accent)]/60" />
                <span className="text-lg">↓</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                  <span className="text-xs text-[var(--muted)]">Focus Points</span>
                  <p className="mt-2 text-3xl font-semibold tracking-tight text-[var(--ink)]">+1 <span className="text-sm font-medium text-[var(--accent)]">FP</span></p>
                  <p className="mt-1 text-[11px] text-[var(--muted)]">Per rewarded minute</p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                  <span className="text-xs text-[var(--muted)]">Experience</span>
                  <p className="mt-2 text-3xl font-semibold tracking-tight text-[var(--ink)]">+2 <span className="text-sm font-medium text-[var(--accent)]">XP</span></p>
                  <p className="mt-1 text-[11px] text-[var(--muted)]">Per rewarded minute</p>
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[var(--muted)]">
              Rewards are calculated from eligible completed study time and
              include per-session and daily limits.
            </p>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default ProgressSection
