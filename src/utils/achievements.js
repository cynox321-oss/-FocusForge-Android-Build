
import { calculateProgression } from './progression.js'

const achievementDefinitions = [
  {
    id: 'first-session',
    title: 'First Steps',
    description: 'Complete your first focus session of at least 1 minute.',
    icon: '◷',
    requirement: '1 session of at least 1 minute',
  },
  {
    id: 'one-hour',
    title: 'Hour of Power',
    description: 'Complete one hour of focused study.',
    icon: '⌛',
    requirement: '60 focus minutes',
  },
  {
    id: 'five-hours',
    title: 'Getting Serious',
    description: 'Accumulate five hours of focused study.',
    icon: '🔥',
    requirement: '300 focus minutes',
  },
  {
    id: 'ten-sessions',
    title: 'Consistency',
    description: 'Complete ten focus sessions of at least 1 minute each.',
    icon: '⚡',
    requirement: '10 completed sessions',
  },
  {
    id: 'three-day-streak',
    title: 'On a Roll',
    description: 'Study on three consecutive days.',
    icon: '📅',
    requirement: '3-day streak',
  },
  {
    id: 'seven-day-streak',
    title: 'Unstoppable',
    description: 'Study on seven consecutive days.',
    icon: '🏆',
    requirement: '7-day streak',
  },
  {
    id: 'subject-explorer',
    title: 'Subject Explorer',
    description: 'Complete qualifying sessions across three subjects.',
    icon: '📚',
    requirement: '3 different subjects',
  },
]

export function calculateAchievements(sessions = []) {
  const validSessions = sessions.filter((session) =>
    Number.isFinite(session.durationSeconds) &&
    session.durationSeconds >= 60 &&
    Number.isFinite(session.completedAt) &&
    session.completedAt <= Date.now()
  )

  const totalSeconds = validSessions.reduce(
    (total, session) => total + session.durationSeconds,
    0
  )

  const uniqueSubjects = new Set(
    validSessions
      .filter((session) => session.subjectId)
      .map((session) => session.subjectId)
  )

  const progression = calculateProgression(validSessions)

  const completedCount = validSessions.length
  const totalMinutes = Math.floor(totalSeconds / 60)

  const achievements = achievementDefinitions.map((achievement) => {
    let unlocked = false

    switch (achievement.id) {
      case 'first-session':
        unlocked = completedCount >= 1
        break

      case 'one-hour':
        unlocked = totalMinutes >= 60
        break

      case 'five-hours':
        unlocked = totalMinutes >= 300
        break

      case 'ten-sessions':
        unlocked = completedCount >= 10
        break

      case 'three-day-streak':
        unlocked = progression.streak >= 3
        break

      case 'seven-day-streak':
        unlocked = progression.streak >= 7
        break

      case 'subject-explorer':
        unlocked = uniqueSubjects.size >= 3
        break
    }

    return {
      ...achievement,
      unlocked,
    }
  })

  return {
    achievements,
    unlockedCount: achievements.filter(
      (achievement) => achievement.unlocked
    ).length,
    totalCount: achievements.length,
  }
}
