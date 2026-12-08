
import { useEffect, useState } from 'react'

// Landing page
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Features from './components/Features'
import ProgressSection from './components/ProgressSection'
import AboutSection from './components/AboutSection'

// Dashboard components
import Sidebar from './components/dashboard/Sidebar'
import DashboardHeader from './components/dashboard/DashboardHeader'
import FocusOverview from './components/dashboard/FocusOverview'
import FocusTimer from './components/dashboard/FocusTimer'
import SubjectProgress from './components/dashboard/SubjectProgress'
import SubjectManager from './components/dashboard/SubjectManager'
import DailyQuests from './components/dashboard/DailyQuests'
import DailyGoal from './components/dashboard/DailyGoal'
import SessionHistory from './components/dashboard/SessionHistory'
import AchievementGallery from './components/dashboard/AchievementGallery'
import Analytics from './components/dashboard/Analytics'
import Settings from './components/dashboard/Settings'
import ProfileSettings from './components/dashboard/ProfileSettings'
import DataBackup from './components/dashboard/DataBackup'
import StudyCalendar from './components/dashboard/StudyCalendar'
import TaskManager from './components/dashboard/TaskManager'
import StudyPlanner from './components/dashboard/StudyPlanner'

// Utility functions
import { calculateProgression } from './utils/progression'
import { calculateAchievements } from './utils/achievements'
import { calculateDailyQuests } from './utils/quests'

import {
  getLocalDateKey,
  getQuestClaimId,
  getQuestReward,
  calculateQuestRewardTotals,
} from './utils/questRewards'

// Safely load saved data
function loadStoredArray(key) {
  try {
    const saved = localStorage.getItem(key)
    const parsed = saved ? JSON.parse(saved) : []

    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}
// Get the beginning of the current week (Monday)
function getWeekStart() {
  const date = new Date()

  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() - ((date.getDay() + 6) % 7))

  return date.getTime()
}

function App() {
  // Page navigation
  const [page, setPage] = useState('home')

  // Theme
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('focusforge-theme')
    return saved === 'dark' ? 'dark' : 'light'
  })
  // Daily focus target, default: 2 hours
const [dailyGoalMinutes, setDailyGoalMinutes] = useState(() => {
  const saved = Number(localStorage.getItem('focusforge-daily-goal'))

  return Number.isInteger(saved) && saved >= 15 && saved <= 720
    ? saved
    : 120
})

  // Subjects
  const [subjects, setSubjects] = useState(
    () => loadStoredArray('focusforge-subjects')
  )

  // Tasks and reminders
  const [tasks, setTasks] = useState(
    () => loadStoredArray('focusforge-tasks')
  )
  // Weekly study plans
const [weeklyPlans, setWeeklyPlans] = useState(
  () => loadStoredArray('focusforge-weekly-plans')
)

  // Completed study sessions
  const [sessions, setSessions] = useState(
    () => loadStoredArray('focusforge-sessions')
  )

  // Claimed daily quests
  const [questClaims, setQuestClaims] = useState(
    () => loadStoredArray('focusforge-quest-claims')
  )

  // Apply and save theme
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('focusforge-theme', theme)

    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) {
      themeColor.setAttribute('content', theme === 'dark' ? '#10140f' : '#f3f3e9')
    }
  }, [theme])
  useEffect(() => {
  localStorage.setItem(
    'focusforge-daily-goal',
    String(dailyGoalMinutes)
  )
}, [dailyGoalMinutes])

  // Save tasks
  useEffect(() => {
    localStorage.setItem('focusforge-tasks', JSON.stringify(tasks))
  }, [tasks])
  // Save weekly study plans
useEffect(() => {
  localStorage.setItem(
    'focusforge-weekly-plans',
    JSON.stringify(weeklyPlans)
  )
}, [weeklyPlans])

  // Save subjects
  useEffect(() => {
    localStorage.setItem(
      'focusforge-subjects',
      JSON.stringify(subjects)
    )
  }, [subjects])

  // Save completed sessions
  useEffect(() => {
    localStorage.setItem(
      'focusforge-sessions',
      JSON.stringify(sessions)
    )
  }, [sessions])

  // Save quest claims
  useEffect(() => {
    localStorage.setItem(
      'focusforge-quest-claims',
      JSON.stringify(questClaims)
    )
  }, [questClaims])

  // Theme toggle with circular reveal
  const toggleTheme = (event) => {
    const nextTheme = theme === 'light' ? 'dark' : 'light'

    const updateTheme = () => setTheme(nextTheme)

    if (!document.startViewTransition) {
      updateTheme()
      return
    }

    const x = event?.clientX ?? window.innerWidth - 40
    const y = event?.clientY ?? 40

    document.documentElement.style.setProperty('--theme-x', `${x}px`)
    document.documentElement.style.setProperty('--theme-y', `${y}px`)

    document.startViewTransition(updateTheme)
  }

  // Navigate between landing page and dashboard
  const openDashboard = () => {
    setPage('dashboard')
    window.scrollTo(0, 0)
  }

  const openHome = () => {
    setPage('home')
    window.scrollTo(0, 0)
  }

  // Add a subject
  const addSubject = (subject) => {
    const newSubject = {
      ...subject,
      id: crypto.randomUUID(),
    }

    setSubjects((current) => [...current, newSubject])
  }

  // Delete a subject
  const deleteSubject = (id) => {
    setSubjects((current) =>
      current.filter((subject) => subject.id !== id)
    )
  }

  // Task management
  const addTask = (task) => {
    setTasks((current) => [
      ...current,
      {
        ...task,
        id: crypto.randomUUID(),
        completed: false,
        completedAt: null,
        createdAt: Date.now(),
      },
    ])
  }

  const updateTask = (id, updates) => {
    setTasks((current) => current.map((task) =>
      task.id === id ? { ...task, ...updates } : task
    ))
  }

  const toggleTask = (id) => {
    setTasks((current) => current.map((task) => {
      if (task.id !== id) return task
      const completed = !task.completed
      return { ...task, completed, completedAt: completed ? Date.now() : null }
    }))
  }

  const deleteTask = (id) => {
    setTasks((current) => current.filter((task) => task.id !== id))
  }
  // Weekly study planner management
const addWeeklyPlan = (plan) => {
  setWeeklyPlans((current) => [
    ...current,
    {
      ...plan,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    },
  ])
}

const updateWeeklyPlan = (id, updates) => {
  setWeeklyPlans((current) =>
    current.map((plan) =>
      plan.id === id ? { ...plan, ...updates } : plan
    )
  )
}

const deleteWeeklyPlan = (id) => {
  setWeeklyPlans((current) =>
    current.filter((plan) => plan.id !== id)
  )
}

  // Restore a FocusForge backup
  const restoreBackup = (backupData) => {
    setSubjects(backupData.subjects)
    setSessions(backupData.sessions)
    setQuestClaims(backupData.questClaims)
    setTasks(Array.isArray(backupData.tasks) ? backupData.tasks : [])
    setWeeklyPlans(
  Array.isArray(backupData.weeklyPlans)
    ? backupData.weeklyPlans
    : []
)

    if (
      Number.isInteger(backupData.dailyGoalMinutes) &&
      backupData.dailyGoalMinutes >= 15 &&
      backupData.dailyGoalMinutes <= 720
    ) {
      setDailyGoalMinutes(backupData.dailyGoalMinutes)
    }

    if (backupData.theme === 'light' || backupData.theme === 'dark') {
      setTheme(backupData.theme)
    }

    if (backupData.profile) {
      const validModes = ['pomodoro', 'deepWork', 'stopwatch']
      const restoredProfile = {
        displayName:
          typeof backupData.profile.displayName === 'string'
            ? backupData.profile.displayName.trim().slice(0, 30)
            : '',
        preferredMode: validModes.includes(backupData.profile.preferredMode)
          ? backupData.profile.preferredMode
          : 'pomodoro',
      }

      localStorage.setItem(
        'focusforge-profile',
        JSON.stringify(restoredProfile)
      )
      window.dispatchEvent(new Event('focusforge-profile-updated'))
    }
  }

  // Record a completed focus session
  const recordSession = (session) => {
    const subjectExists = subjects.some(
      (subject) => subject.id === session.subjectId
    )

    if (
      !subjectExists ||
      !Number.isFinite(session.durationSeconds) ||
      session.durationSeconds <= 0
    ) {
      return
    }

    const selectedSubject = subjects.find(
      (subject) => subject.id === session.subjectId
    )

    const newSession = {
      ...session,
      subjectName: selectedSubject?.name || session.subjectName || 'Archived subject',
      id: crypto.randomUUID(),
      completedAt: Date.now(),
    }

    setSessions((current) => [...current, newSession])
  }

  // Calculate session-based progression
  const sessionProgression = calculateProgression(sessions)

  // Calculate achievements
  const achievementData = calculateAchievements(sessions)

  // Calculate daily quests
  const dailyQuests = calculateDailyQuests(sessions)

  // Calculate claimed quest bonuses
  const questRewardTotals = calculateQuestRewardTotals(questClaims)

  const totalXP =
    sessionProgression.xp + questRewardTotals.xp

  // Combine session rewards and quest rewards
  const progression = {
    ...sessionProgression,

    focusPoints:
      sessionProgression.focusPoints +
      questRewardTotals.focusPoints,

    xp: totalXP,

    level: Math.floor(totalXP / 100) + 1,

    levelXP: totalXP % 100,

    xpToNextLevel: 100 - (totalXP % 100),
  }

  // Identify today's claimed quests
  const todayKey = getLocalDateKey()

  const claimedQuestIds = new Set(
    questClaims
      .filter((claim) => claim.dateKey === todayKey)
      .map((claim) => claim.questId)
  )

  const dailyQuestsWithClaims = dailyQuests.map((quest) => ({
    ...quest,
    claimed: claimedQuestIds.has(quest.id),
  }))

  // Claim a completed daily quest
  const claimDailyQuest = (questId) => {
    const quest = dailyQuests.find(
      (item) => item.id === questId
    )

    if (!quest || !quest.completed) return

    const dateKey = getLocalDateKey()
    const claimId = getQuestClaimId(dateKey, questId)
    const reward = getQuestReward(questId)

    setQuestClaims((current) => {
      // Prevent duplicate claims
      if (current.some((claim) => claim.id === claimId)) {
        return current
      }

      return [
        ...current,
        {
          id: claimId,
          dateKey,
          questId,
          focusPoints: reward.focusPoints,
          xp: reward.xp,
          claimedAt: Date.now(),
        },
      ]
    })
  }

  // Calculate today's completed focus time
  const startOfToday = new Date()
  startOfToday.setHours(0, 0, 0, 0)

  const todayFocusSeconds = sessions.reduce((total, session) => {
    const completedToday =
      Number.isFinite(session.completedAt) &&
      session.completedAt >= startOfToday.getTime() &&
      session.completedAt <= Date.now()

    return completedToday &&
      Number.isFinite(session.durationSeconds)
      ? total + Math.max(0, session.durationSeconds)
      : total
  }, 0)

  const todayFocusMinutes = Math.floor(
    todayFocusSeconds / 60
  )

  // Calculate this week's completed study time per subject
  const weekStart = getWeekStart()
  const weeklySeconds = {}

  sessions.forEach((session) => {
    const completedThisWeek =
      Number.isFinite(session.completedAt) &&
      session.completedAt >= weekStart &&
      session.completedAt <= Date.now()

    if (
      completedThisWeek &&
      Number.isFinite(session.durationSeconds)
    ) {
      weeklySeconds[session.subjectId] =
        (weeklySeconds[session.subjectId] || 0) +
        Math.max(0, session.durationSeconds)
    }
  })

  // Attach weekly progress to subjects
  const subjectsWithProgress = subjects.map((subject) => ({
    ...subject,
    completedMinutes: Math.floor(
      (weeklySeconds[subject.id] || 0) / 60
    ),
  }))

  // Landing page
  if (page === 'home') {
  return (
    <div className="min-h-screen">
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onGetStarted={openDashboard}
      />

      <Hero onStart={openDashboard} />

      <Features />

      <ProgressSection />

      <AboutSection onStart={openDashboard} />

      <Footer onStart={openDashboard} />
    </div>
  )
}

  // Dashboard
  return (
    <div className="min-h-screen bg-[var(--page)] lg:flex">

      <Sidebar onBackToHome={openHome} />

      <main id="dashboard" className="min-w-0 flex-1">

        <DashboardHeader
          theme={theme}
          toggleTheme={toggleTheme}
        />

        <div className="mx-auto grid max-w-[1536px] gap-9 px-6 py-8 lg:px-10 lg:py-10">

          {/* Overview */}
          <FocusOverview
            stats={{
              focusMinutes: todayFocusMinutes,
              focusPoints: progression.focusPoints,
              level: progression.level,
              streak: progression.streak,
              levelXP: progression.levelXP,
              xpToNextLevel: progression.xpToNextLevel,
            }}
            
          />
          <DailyGoal
  goalMinutes={dailyGoalMinutes}
  todayFocusMinutes={todayFocusMinutes}
  onGoalChange={setDailyGoalMinutes}
/>
{/* Weekly Study Planner */}
<StudyPlanner
  subjects={subjects}
  plans={weeklyPlans}
  onAddPlan={addWeeklyPlan}
  onUpdatePlan={updateWeeklyPlan}
  onDeletePlan={deleteWeeklyPlan}
/>

          {/* Timer and study management */}
          <div className="grid grid-cols-1 items-start gap-8 xl:grid-cols-[minmax(0,1.15fr)_minmax(360px,0.85fr)]">

            <FocusTimer
              subjects={subjects}
              onSessionComplete={recordSession}
            />

            <div className="grid gap-8">

              <TaskManager
                tasks={tasks}
                onAddTask={addTask}
                onUpdateTask={updateTask}
                onToggleTask={toggleTask}
                onDeleteTask={deleteTask}
              />

              <SubjectProgress
                subjects={subjectsWithProgress}
              />

              <SubjectManager
                subjects={subjects}
                onAddSubject={addSubject}
                onDeleteSubject={deleteSubject}
              />

              <DailyQuests
                quests={dailyQuestsWithClaims}
                onClaim={claimDailyQuest}
              />

            </div>
          </div>

          {/* Session history */}
          <SessionHistory
            sessions={sessions}
            subjects={subjects}
          />

          {/* Achievements */}
          <AchievementGallery
            data={achievementData}
          />

          {/* Analytics */}
          <Analytics
            sessions={sessions}
            subjects={subjects}
          />
          {/* Monthly study calendar */}
<StudyCalendar
  sessions={sessions}
/>

          {/* Settings */}
          <Settings
            theme={theme}
            toggleTheme={toggleTheme}
          />
          <ProfileSettings />

        {/* Data backup */}
<DataBackup
  subjects={subjects}
  sessions={sessions}
  questClaims={questClaims}
  tasks={tasks}
  weeklyPlans={weeklyPlans}
  dailyGoalMinutes={dailyGoalMinutes}
  theme={theme}
  onImport={restoreBackup}
/>
        </div>
      </main>
    </div>
  )
}

export default App
