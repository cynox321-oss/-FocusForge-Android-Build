
function AchievementGallery({ data }) {
  const achievements = data?.achievements ?? []
  const unlockedCount = data?.unlockedCount ?? 0
  const totalCount = data?.totalCount ?? achievements.length

  return (
    <section
      id="achievements"
      className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_4px_16px_#00000006] sm:p-8"
    >
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Milestones
          </p>

          <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">
            Achievements
          </h2>

          <p className="mt-1 text-sm text-[var(--muted)]">
            Every milestone tells a story of progress.
          </p>
          <p className="mt-2 text-xs text-[var(--muted)]">
            Sessions must last at least 1 minute to count toward milestones.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border)] px-4 py-3 text-right">
          <p className="text-2xl font-semibold tabular-nums text-[var(--ink)]">
            {unlockedCount}
            <span className="text-sm font-medium text-[var(--muted)]">
              {' '}/ {totalCount}
            </span>
          </p>
          <p className="text-xs text-[var(--muted)]">
            Unlocked
          </p>
        </div>
      </div>

      {achievements.length === 0 ? (
        <div className="py-12 text-center">
          <div className="mb-4 text-4xl">🏆</div>
          <h3 className="font-semibold text-[var(--ink)]">
            Your achievements await
          </h3>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Complete study sessions to begin unlocking milestones.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {achievements.map((achievement) => (
            <article
              key={achievement.id}
              aria-label={`${achievement.title}: ${
                achievement.unlocked ? 'Unlocked' : 'Locked'
              }`}
              className={`relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 ${
                achievement.unlocked
                  ? 'border-[var(--accent)]/40 bg-[var(--accent-soft)]/10'
                  : 'border-[var(--border)] bg-[var(--page)] opacity-75'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`grid h-12 w-12 place-items-center rounded-2xl text-2xl ${
                    achievement.unlocked
                      ? 'bg-[var(--accent-soft)]/30'
                      : 'bg-[var(--surface)] grayscale'
                  }`}
                >
                  {achievement.icon}
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                    achievement.unlocked
                      ? 'bg-[var(--accent-soft)]/30 text-[var(--accent)]'
                      : 'bg-[var(--border)] text-[var(--muted)]'
                  }`}
                >
                  {achievement.unlocked ? 'Unlocked' : 'Locked'}
                </span>
              </div>

              <h3 className="mt-5 font-semibold text-[var(--ink)]">
                {achievement.title}
              </h3>

              <p className="mt-1 min-h-10 text-xs leading-relaxed text-[var(--muted)]">
                {achievement.description}
              </p>

              <div className="mt-4 border-t border-[var(--border)] pt-3">
                <p className="text-xs font-medium text-[var(--muted)]">
                  Goal: {achievement.requirement}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default AchievementGallery
