
const FP_PER_MINUTE = 1
const XP_PER_MINUTE = 2
const XP_PER_LEVEL = 100

const MAX_REWARDED_SESSION_MINUTES = 120
const MAX_REWARDED_DAILY_MINUTES = 240

function getDateKey(timestamp) {
  const date = new Date(timestamp)

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function calculateStreak(sessions) {
  const activeDays = new Set(
    sessions
      .filter((session) =>
        Number.isFinite(session.durationSeconds) &&
        session.durationSeconds >= 60 &&
        Number.isFinite(session.completedAt) &&
        session.completedAt <= Date.now()
      )
      .map((session) => getDateKey(session.completedAt))
  )

  const cursor = new Date()
  cursor.setHours(0, 0, 0, 0)

  const todayKey = getDateKey(cursor.getTime())

  if (!activeDays.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1)

    if (!activeDays.has(getDateKey(cursor.getTime()))) {
      return 0
    }
  }

  let streak = 0

  while (activeDays.has(getDateKey(cursor.getTime()))) {
    streak++
    cursor.setDate(cursor.getDate() - 1)
  }

  return streak
}

export function calculateProgression(sessions) {
  const dailyRewardedMinutes = new Map()

  let rewardedMinutes = 0

  const validSessions = [...sessions]
    .filter((session) =>
      Number.isFinite(session.durationSeconds) &&
      session.durationSeconds >= 60 &&
      Number.isFinite(session.completedAt) &&
      session.completedAt <= Date.now()
    )
    .sort((a, b) => a.completedAt - b.completedAt)

  for (const session of validSessions) {
    const dateKey = getDateKey(session.completedAt)

    const alreadyRewarded =
      dailyRewardedMinutes.get(dateKey) || 0

    const availableDailyMinutes = Math.max(
      0,
      MAX_REWARDED_DAILY_MINUTES - alreadyRewarded
    )

    const sessionMinutes = Math.min(
      Math.floor(session.durationSeconds / 60),
      MAX_REWARDED_SESSION_MINUTES
    )

    const earnedMinutes = Math.min(
      sessionMinutes,
      availableDailyMinutes
    )

    dailyRewardedMinutes.set(
      dateKey,
      alreadyRewarded + earnedMinutes
    )

    rewardedMinutes += earnedMinutes
  }

  const focusPoints = rewardedMinutes * FP_PER_MINUTE
  const xp = rewardedMinutes * XP_PER_MINUTE

  const level = Math.floor(xp / XP_PER_LEVEL) + 1
  const levelXP = xp % XP_PER_LEVEL

  return {
    focusPoints,
    xp,
    level,
    levelXP,
    xpToNextLevel: XP_PER_LEVEL - levelXP,
    rewardedMinutes,
    streak: calculateStreak(validSessions),
  }
}
