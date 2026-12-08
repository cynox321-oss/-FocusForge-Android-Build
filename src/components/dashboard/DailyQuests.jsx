
import { getQuestReward } from '../../utils/questRewards'

function DailyQuests({ quests = [], onClaim }) {
  const completedCount = quests.filter(
    (quest) => quest.completed
  ).length

  return (
    <section id="quests">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">
            Daily quests
          </h2>

          <p className="mt-1 text-sm text-[var(--muted)]">
            Small challenges. Meaningful progress.
          </p>
          <p className="mt-2 text-xs text-[var(--muted)]">
            A focus session must last at least 1 minute to count toward quests and rewards.
          </p>
        </div>

        <span className="text-xs font-medium text-[var(--muted)]">
          {completedCount} / {quests.length} completed
        </span>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_4px_16px_#00000006]">
        {quests.length === 0 ? (
          <div className="py-10 text-center">
            <div className="mb-4 text-3xl">🎯</div>

            <h3 className="font-semibold text-[var(--ink)]">
              Your next challenge awaits
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
              Daily quests will appear here once your study goals are configured.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {quests.map((quest) => {
              const progress = Math.max(
                0,
                Number(quest.progress) || 0
              )

              const target = Math.max(
                0,
                Number(quest.target) || 0
              )

              const percentage = target > 0
                ? Math.min(100, Math.round((progress / target) * 100))
                : 0

              const reward = getQuestReward(quest.id)

              return (
                <article
                  key={quest.id}
                  className="rounded-xl border border-[var(--border)] p-4 transition hover:bg-[var(--page)]"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm ${
                        quest.completed
                          ? 'bg-[var(--accent-soft)]/40 text-[var(--accent)]'
                          : 'bg-[var(--page)] text-[var(--muted)]'
                      }`}
                    >
                      {quest.completed ? '✓' : '○'}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[var(--ink)]">
                          {quest.title}
                        </h3>

                        <span className="shrink-0 rounded-full bg-[var(--accent-soft)]/25 px-3 py-1 text-xs font-semibold text-[var(--ink)]">
                          +{reward.focusPoints} FP · +{reward.xp} XP
                        </span>
                      </div>

                      {quest.description && (
                        <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                          {quest.description}
                        </p>
                      )}

                      {target > 0 && (
                        <>
                          <div className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--border)]">
                            <div
                              className="h-full rounded-full bg-[var(--accent)] transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>

                          <p className="mt-2 text-right text-xs text-[var(--muted)]">
                            {Math.min(progress, target)} / {target}
                          </p>
                        </>
                      )}

                      {quest.claimed ? (
                        <p className="mt-3 text-xs font-semibold text-[var(--accent)]">
                          ✓ Reward claimed
                        </p>
                      ) : quest.completed ? (
                        <button
                          type="button"
                          onClick={() => onClaim?.(quest.id)}
                          className="mt-4 rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-semibold text-[var(--page)] transition hover:opacity-80"
                        >
                          Claim reward ↗
                        </button>
                      ) : null}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

export default DailyQuests
