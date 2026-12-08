
import BrandWordmark from './BrandWordmark'

const features = [
  {
    number: '01',
    icon: '◷',
    title: 'Focus without distractions',
    description:
      'Use Pomodoro, Deep Work and Stopwatch sessions to give your attention a clear direction.',
    id: 'focus-feature',
  },
  {
    number: '02',
    icon: '▤',
    title: 'Plan tasks and subjects',
    description:
      'Manage assignments with due dates and priorities, create subjects and set weekly study targets.',
    id: 'subjects-feature',
  },
  {
    number: '03',
    icon: '✦',
    title: 'Make progress rewarding',
    description:
      'Earn Focus Points and XP, unlock achievements and complete daily study quests.',
    id: 'rewards-feature',
  },
  {
    number: '04',
    icon: '▥',
    title: 'Understand your progress',
    description:
      'Explore session history, weekly activity, subject breakdowns and your study calendar.',
    id: 'analytics-feature',
  },
]

function Features() {
  return (
    <section
      id="features"
      className="border-t border-[var(--border)] px-6 py-24 sm:px-8 md:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-14 max-w-2xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
            Built around your focus
          </p>

          <h2 className="text-4xl font-medium leading-tight tracking-tight text-[var(--ink)] md:text-6xl">
            Everything you need.
            <br />
            Nothing you don't.
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)]">
            A study workspace that turns your focused time
            into organised progress and meaningful milestones.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article
              id={feature.id}
              key={feature.number}
              className="group flex min-h-[280px] flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_#0000000a]"
            >
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[var(--accent-soft)]/20 text-2xl text-[var(--ink)] transition-transform duration-300 group-hover:scale-105">
                  {feature.icon}
                </span>

                <span className="text-xs font-medium tracking-wider text-[var(--muted)]">
                  {feature.number}
                </span>
              </div>

              <div className="mt-auto pt-12">
                <h3 className="text-lg font-semibold tracking-tight text-[var(--ink)]">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Closing statement */}
        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-[var(--border)] pt-8 sm:flex-row sm:items-center">
          <p className="max-w-lg text-sm leading-relaxed text-[var(--muted)]">
            Every session matters. Every small improvement counts.
            Build a study routine that keeps moving forward.
          </p>

          <span className="text-sm font-semibold tracking-wide text-[var(--ink)]">
            <BrandWordmark showPeriod={false} /> <span aria-hidden="true">—</span> Study. Earn. Rise.
          </span>
        </div>

      </div>
    </section>
  )
}

export default Features
