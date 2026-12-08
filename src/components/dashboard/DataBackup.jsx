import { useRef, useState } from 'react'

const VALID_MODES = ['pomodoro', 'deepWork', 'stopwatch']
const VALID_DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

function isValidWeeklyPlan(plan) {
  if (!plan || typeof plan !== 'object') return false

  const validTime =
    typeof plan.startTime === 'string' &&
    /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(plan.startTime)

  const duration = Number(plan.durationMinutes)

  return (
    typeof plan.id === 'string' &&
    VALID_DAYS.includes(plan.day) &&
    typeof plan.subjectId === 'string' &&
    validTime &&
    Number.isInteger(duration) &&
    duration >= 15 &&
    duration <= 360 &&
    getEndMinutes(plan.startTime) + duration <= 1440 &&
    VALID_MODES.includes(plan.mode) &&
    (plan.topic === undefined ||
      (typeof plan.topic === 'string' && plan.topic.length <= 100))
  )
}

function getEndMinutes(time) {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

function isValidDateKey(value) {
  if (value === undefined || value === '') return true
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false

  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
}

function isValidTask(task) {
  return Boolean(
    task &&
    typeof task.id === 'string' &&
    typeof task.title === 'string' &&
    task.title.trim().length > 0 &&
    task.title.length <= 80 &&
    (task.details === undefined || (typeof task.details === 'string' && task.details.length <= 240)) &&
    isValidDateKey(task.dueDate) &&
    ['low', 'medium', 'high'].includes(task.priority) &&
    typeof task.completed === 'boolean' &&
    Number.isFinite(task.createdAt)
  )
}

function validateBackup(backup) {
  if (
    !backup ||
    backup.app !== 'FocusForge' ||
    ![1, 2, 3].includes(backup.schemaVersion) ||
    !backup.data ||
    typeof backup.data !== 'object'
  ) {
    return false
  }

  const {
  subjects,
  sessions,
  questClaims,
  tasks = [],
  weeklyPlans = [],
  profile,
  dailyGoalMinutes,
  theme,
} = backup.data

  if (
  !Array.isArray(subjects) ||
  !Array.isArray(sessions) ||
  !Array.isArray(questClaims) ||
  !Array.isArray(tasks) ||
  !Array.isArray(weeklyPlans) ||
  ([2, 3].includes(backup.schemaVersion) && !Array.isArray(backup.data.tasks)) ||
  (backup.schemaVersion === 3 && !Array.isArray(backup.data.weeklyPlans))
) {
  return false
}
  const validSubjects = subjects.every((subject) =>
    subject &&
    typeof subject.id === 'string' &&
    typeof subject.name === 'string' &&
    subject.name.trim().length > 0 &&
    subject.name.length <= 40 &&
    Number.isFinite(subject.targetMinutes) &&
    subject.targetMinutes > 0 &&
    subject.targetMinutes <= 10080
  )

  const validSessions = sessions.every((session) =>
    session &&
    typeof session.id === 'string' &&
    typeof session.subjectId === 'string' &&
    Number.isFinite(session.durationSeconds) &&
    session.durationSeconds > 0 &&
    Number.isFinite(session.completedAt) &&
    (!session.mode || VALID_MODES.includes(session.mode))
  )

  const validClaims = questClaims.every((claim) =>
    claim &&
    typeof claim.id === 'string' &&
    typeof claim.questId === 'string' &&
    typeof claim.dateKey === 'string' &&
    Number.isFinite(claim.focusPoints) &&
    claim.focusPoints >= 0 &&
    Number.isFinite(claim.xp) &&
    claim.xp >= 0
  )

  const validTasks = tasks.every(isValidTask)
  const validWeeklyPlans = weeklyPlans.every(isValidWeeklyPlan)
  const validProfile = profile === undefined || (
    profile &&
    typeof profile === 'object' &&
    !Array.isArray(profile) &&
    (profile.displayName === undefined || typeof profile.displayName === 'string') &&
    (profile.preferredMode === undefined || VALID_MODES.includes(profile.preferredMode))
  )
  const validGoal = dailyGoalMinutes === undefined || (
    Number.isInteger(dailyGoalMinutes) && dailyGoalMinutes >= 15 && dailyGoalMinutes <= 720
  )
  const validTheme = theme === undefined || theme === 'light' || theme === 'dark'

  return (
  validSubjects &&
  validSessions &&
  validClaims &&
  validTasks &&
  validWeeklyPlans &&
  validProfile &&
  validGoal &&
  validTheme
)
}

function readProfile() {
  try {
    return JSON.parse(localStorage.getItem('focusforge-profile')) || {
      displayName: '',
      preferredMode: 'pomodoro',
    }
  } catch {
    return { displayName: '', preferredMode: 'pomodoro' }
  }
}

function DataBackup({
  subjects = [],
  sessions = [],
  questClaims = [],
  tasks = [],
    weeklyPlans = [],
  dailyGoalMinutes = 120,
  theme = 'light',
  onImport,
}) {
  const fileInputRef = useRef(null)
  const [status, setStatus] = useState(null)
  const [isImporting, setIsImporting] = useState(false)

  const exportBackup = () => {
    const backup = {
      app: 'FocusForge',
     schemaVersion: 3,
      exportedAt: new Date().toISOString(),
     data: {
  subjects,
  sessions,
  questClaims,
  tasks,
  weeklyPlans,
  profile: readProfile(),
        dailyGoalMinutes,
        theme,
      },
    }

    const blob = new Blob([JSON.stringify(backup, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    const date = new Date().toISOString().slice(0, 10)

    link.href = url
    link.download = `focusforge-backup-${date}.json`
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)

    setStatus({ type: 'success', message: 'Backup downloaded successfully.' })
  }

  const handleImport = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    setStatus(null)

    if (file.size > 5 * 1024 * 1024) {
      setStatus({ type: 'error', message: 'The backup file is larger than 5 MB.' })
      event.target.value = ''
      return
    }

    setIsImporting(true)

    try {
      const backup = JSON.parse(await file.text())
      if (!validateBackup(backup)) {
        throw new Error('This file is not a valid FocusForge backup.')
      }

      const data = {
  ...backup.data,
  tasks: Array.isArray(backup.data.tasks)
    ? backup.data.tasks
    : [],
  weeklyPlans: Array.isArray(backup.data.weeklyPlans)
    ? backup.data.weeklyPlans
    : [],
}

      const confirmed = window.confirm(
        `Restore this FocusForge backup?\n\n` +
        `${data.subjects.length} subjects\n` +
        `${data.sessions.length} sessions\n` +
        `${data.tasks.length} tasks\n` +
        `${data.weeklyPlans.length} weekly study plans\n` +
        `${data.questClaims.length} quest claims\n\n` +
        'This will replace your current saved study data.'
      )

      if (!confirmed) {
        setStatus({ type: 'info', message: 'Restore cancelled. Your data was not changed.' })
        return
      }

      if (!onImport) throw new Error('The restore feature is not connected yet.')

      onImport(data)
      setStatus({ type: 'success', message: 'Backup restored successfully.' })
    } catch (error) {
      setStatus({ type: 'error', message: error instanceof Error ? error.message : 'Unable to restore this backup.' })
    } finally {
      setIsImporting(false)
      event.target.value = ''
    }
  }

  return (
    <section id="data-backup" className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="flex items-start gap-4">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)]/25 text-xl text-[var(--accent)]" aria-hidden="true">↓</div>
        <div>
          <h3 className="font-semibold text-[var(--ink)]">Data backup</h3>
          <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
            Export or restore your subjects, tasks, weekly study plans, focus history, rewards and preferences. Your data stays in this browser unless you export it.
          </p>
        </div>
      </div>

      <div className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        {[
          { label: 'Subjects', value: subjects.length },
          { label: 'Tasks', value: tasks.length },
          { label: 'Weekly plans', value: weeklyPlans.length },
          { label: 'Sessions', value: sessions.length },
          { label: 'Claims', value: questClaims.length },
        ].map((item) => (
          <div key={item.label} className="rounded-xl bg-[var(--page)] p-3 text-center">
            <p className="text-xl font-semibold tabular-nums text-[var(--ink)]">{item.value}</p>
            <p className="mt-1 text-xs text-[var(--muted)]">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={exportBackup} className="rounded-xl bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-[var(--page)] transition hover:opacity-80">
          Download backup ↓
        </button>
        <button type="button" onClick={() => fileInputRef.current?.click()} disabled={isImporting || !onImport} className="rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--ink)] transition hover:bg-[var(--page)] disabled:cursor-not-allowed disabled:opacity-50">
          {isImporting ? 'Restoring...' : 'Restore backup ↗'}
        </button>
      </div>

      <input ref={fileInputRef} type="file" accept=".json,application/json" onChange={handleImport} className="sr-only" aria-label="Choose FocusForge backup file" />

      {status && (
        <p role={status.type === 'error' ? 'alert' : 'status'} className={`mt-4 text-sm ${status.type === 'error' ? 'text-red-500' : status.type === 'success' ? 'text-[var(--accent)]' : 'text-[var(--muted)]'}`}>
          {status.message}
        </p>
      )}

      <p className="mt-4 text-xs leading-relaxed text-[var(--muted)]">
        Restoring replaces your current saved data. Download a backup first if you need to preserve it. Version 1 backups from earlier FocusForge builds are also supported.
      </p>
    </section>
  )
}

export default DataBackup
