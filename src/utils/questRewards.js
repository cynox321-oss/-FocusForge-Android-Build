
export const DAILY_QUEST_REWARDS = {
  'daily-session': {
    focusPoints: 5,
    xp: 10,
  },
  'daily-focus': {
    focusPoints: 10,
    xp: 20,
  },
  'daily-explorer': {
    focusPoints: 10,
    xp: 20,
  },
  'daily-deep-work': {
    focusPoints: 15,
    xp: 30,
  },
}

export function getLocalDateKey(timestamp = Date.now()) {
  const date = new Date(timestamp)

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function getQuestClaimId(dateKey, questId) {
  return `${dateKey}:${questId}`
}

export function getQuestReward(questId) {
  return DAILY_QUEST_REWARDS[questId] ?? {
    focusPoints: 0,
    xp: 0,
  }
}

export function calculateQuestRewardTotals(claims = []) {
  const seen = new Set()

  return claims.reduce(
    (totals, claim) => {
      if (
        !claim ||
        typeof claim.id !== 'string' ||
        seen.has(claim.id)
      ) {
        return totals
      }

      seen.add(claim.id)

      const focusPoints = Number(claim.focusPoints)
      const xp = Number(claim.xp)

      return {
        focusPoints:
          totals.focusPoints +
          (Number.isFinite(focusPoints) ? Math.max(0, focusPoints) : 0),

        xp:
          totals.xp +
          (Number.isFinite(xp) ? Math.max(0, xp) : 0),
      }
    },
    {
      focusPoints: 0,
      xp: 0,
    }
  )
}
