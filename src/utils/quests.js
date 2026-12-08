
function getLocalDateKey(timestamp) {
  const date = new Date(timestamp)

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function calculateDailyQuests(sessions = []) {
  const today = getLocalDateKey(Date.now())

  const todaysSessions = sessions.filter((session) =>
    Number.isFinite(session.completedAt) &&
    session.completedAt <= Date.now() &&
    getLocalDateKey(session.completedAt) === today &&
    Number.isFinite(session.durationSeconds) &&
    session.durationSeconds >= 60
  )

  const totalMinutes = Math.floor(
    todaysSessions.reduce(
      (total, session) => total + session.durationSeconds,
      0
    ) / 60
  )

  const uniqueSubjects = new Set(
    todaysSessions
      .filter((session) => session.subjectId)
      .map((session) => session.subjectId)
  )

  const deepWorkSessions = todaysSessions.filter(
    (session) => session.mode === 'deepWork'
  ).length

  return [
    {
      id: 'daily-session',
      title: 'Show Up',
      description: 'Complete a focus session of at least 1 minute today.',
      progress: Math.min(todaysSessions.length, 1),
      target: 1,
    },
    {
      id: 'daily-focus',
      title: 'Focused 25',
      description: 'Accumulate 25 minutes from qualifying focus sessions today.',
      progress: Math.min(totalMinutes, 25),
      target: 25,
    },
    {
      id: 'daily-explorer',
      title: 'Subject Explorer',
      description: 'Study at least two subjects in qualifying sessions today.',
      progress: Math.min(uniqueSubjects.size, 2),
      target: 2,
    },
    {
      id: 'daily-deep-work',
      title: 'Deep Work',
      description: 'Complete a Deep Work session of at least 1 minute today.',
      progress: Math.min(deepWorkSessions, 1),
      target: 1,
    },
  ].map((quest) => ({
    ...quest,
    completed: quest.progress >= quest.target,
  }))
}
