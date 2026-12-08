import { useCallback, useEffect, useRef, useState } from 'react'

const timerModes = [
  { id: 'pomodoro', label: 'Pomodoro', duration: 25 * 60 },
  { id: 'deepWork', label: 'Deep Work', duration: 50 * 60 },
  { id: 'stopwatch', label: 'Stopwatch', duration: 0 },
]

function getPreferredMode() {
  try {
    const profile = JSON.parse(localStorage.getItem('focusforge-profile'))
    return timerModes.some((item) => item.id === profile?.preferredMode)
      ? profile.preferredMode
      : 'pomodoro'
  } catch {
    return 'pomodoro'
  }
}

function formatTime(totalSeconds) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds))
  const hours = Math.floor(safeSeconds / 3600)
  const minutes = Math.floor((safeSeconds % 3600) / 60)
  const seconds = safeSeconds % 60
  const pad = (value) => String(value).padStart(2, '0')

  return hours > 0
    ? `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
    : `${pad(minutes)}:${pad(seconds)}`
}

function FocusTimer({ subjects = [], onSessionComplete }) {
  const [mode, setMode] = useState(getPreferredMode)
  const selectedMode = timerModes.find((item) => item.id === mode) ?? timerModes[0]
  const [selectedSubjectId, setSelectedSubjectId] = useState(subjects[0]?.id ?? '')
  const [remainingSeconds, setRemainingSeconds] = useState(selectedMode.duration)
  const [elapsedMs, setElapsedMs] = useState(0)
  const [displaySeconds, setDisplaySeconds] = useState(selectedMode.duration)
  const [isRunning, setIsRunning] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const deadlineRef = useRef(null)
  const startedAtRef = useRef(null)
  const sessionSubjectIdRef = useRef(null)
  const completionSentRef = useRef(false)

  useEffect(() => {
    const selectedStillExists = subjects.some((subject) => subject.id === selectedSubjectId)
    if (!selectedStillExists) setSelectedSubjectId(subjects[0]?.id ?? '')
  }, [subjects, selectedSubjectId])

  const completeSession = useCallback((durationSeconds) => {
    if (completionSentRef.current) return

    completionSentRef.current = true
    setIsRunning(false)
    setIsComplete(true)
    onSessionComplete?.({
      subjectId: sessionSubjectIdRef.current ?? selectedSubjectId,
      durationSeconds,
      mode,
    })
  }, [mode, onSessionComplete, selectedSubjectId])

  const handleModeChange = (nextMode) => {
    const nextModeConfig = timerModes.find((item) => item.id === nextMode)
    if (!nextModeConfig) return

    setIsRunning(false)
    setIsComplete(false)
    setElapsedMs(0)
    setRemainingSeconds(nextModeConfig.duration)
    setDisplaySeconds(nextModeConfig.duration)
    setMode(nextMode)
    completionSentRef.current = false
    deadlineRef.current = null
    startedAtRef.current = null
    sessionSubjectIdRef.current = null
  }

  // Keep the preferred mode in sync with profile changes, but never interrupt a running session.
  useEffect(() => {
    const applyPreferredMode = () => {
      if (isRunning) return
      const preferredMode = getPreferredMode()
      if (preferredMode !== mode) handleModeChange(preferredMode)
    }

    window.addEventListener('focusforge-profile-updated', applyPreferredMode)
    return () => window.removeEventListener('focusforge-profile-updated', applyPreferredMode)
  }, [isRunning, mode])

  // Use timestamps rather than counting interval callbacks; browser throttling will not drift the timer.
  useEffect(() => {
    if (!isRunning) return undefined

    const interval = window.setInterval(() => {
      if (mode === 'stopwatch') {
        const totalMs = elapsedMs + (Date.now() - startedAtRef.current)
        setDisplaySeconds(Math.floor(totalMs / 1000))
        return
      }

      const secondsLeft = Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000))
      setRemainingSeconds(secondsLeft)
      setDisplaySeconds(secondsLeft)

      if (secondsLeft === 0) completeSession(selectedMode.duration)
    }, 250)

    return () => window.clearInterval(interval)
  }, [completeSession, elapsedMs, isRunning, mode, selectedMode.duration])

  // Pause when the tab is hidden. If the countdown elapsed while hidden, record it as completed.
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState !== 'hidden' || !isRunning) return

      if (mode === 'stopwatch') {
        const totalMs = elapsedMs + (Date.now() - startedAtRef.current)
        setElapsedMs(totalMs)
        setDisplaySeconds(Math.floor(totalMs / 1000))
        setIsRunning(false)
        return
      }

      const secondsLeft = Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000))
      setRemainingSeconds(secondsLeft)
      setDisplaySeconds(secondsLeft)

      if (secondsLeft === 0) {
        completeSession(selectedMode.duration)
      } else {
        setIsRunning(false)
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [completeSession, elapsedMs, isRunning, mode, selectedMode.duration])

  const handleStart = () => {
    if (!selectedSubjectId || isComplete) return
    if (sessionSubjectIdRef.current === null) {
      sessionSubjectIdRef.current = selectedSubjectId
    }

    if (mode === 'stopwatch') {
      startedAtRef.current = Date.now()
    } else {
      deadlineRef.current = Date.now() + remainingSeconds * 1000
    }

    setIsRunning(true)
  }

  const handlePause = () => {
    if (mode === 'stopwatch') {
      const totalMs = elapsedMs + (Date.now() - startedAtRef.current)
      setElapsedMs(totalMs)
      setDisplaySeconds(Math.floor(totalMs / 1000))
    } else {
      const secondsLeft = Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000))
      setRemainingSeconds(secondsLeft)
      setDisplaySeconds(secondsLeft)
      if (secondsLeft === 0) completeSession(selectedMode.duration)
    }

    setIsRunning(false)
  }

  const handleFinishStopwatch = () => {
    const totalMs = elapsedMs + (isRunning ? Date.now() - startedAtRef.current : 0)
    const durationSeconds = Math.floor(totalMs / 1000)
    if (durationSeconds <= 0) return

    setElapsedMs(totalMs)
    setDisplaySeconds(durationSeconds)
    completeSession(durationSeconds)
  }

  const handleReset = () => {
    setIsRunning(false)
    setIsComplete(false)
    setElapsedMs(0)
    setRemainingSeconds(selectedMode.duration)
    setDisplaySeconds(selectedMode.duration)
    completionSentRef.current = false
    deadlineRef.current = null
    startedAtRef.current = null
    sessionSubjectIdRef.current = null
  }

  const progress = mode === 'stopwatch'
    ? ((displaySeconds % 60) / 60) * 100
    : Math.min(100, Math.max(0, ((selectedMode.duration - remainingSeconds) / selectedMode.duration) * 100))

  return (
    <section id="timer" className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_4px_16px_#00000006] sm:p-8">
      <div className="mb-7">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">Focus Timer</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">Give your attention one place to go.</p>
      </div>

      <div className="mb-6">
        <label htmlFor="focus-subject" className="mb-2 block text-sm font-medium text-[var(--ink)]">What are you studying?</label>
        <select
          id="focus-subject"
          value={selectedSubjectId}
          onChange={(event) => setSelectedSubjectId(event.target.value)}
          disabled={isRunning || isComplete || elapsedMs > 0 || remainingSeconds < selectedMode.duration}
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--page)] px-4 py-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)] disabled:opacity-60"
        >
          <option value="">Choose a subject</option>
          {subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
        </select>
      </div>

      <div className="mb-9 flex flex-wrap gap-2" role="group" aria-label="Timer mode">
        {timerModes.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleModeChange(item.id)}
            disabled={isRunning}
            aria-pressed={mode === item.id}
            className={`rounded-full border px-4 py-2.5 text-sm font-medium transition duration-200 disabled:cursor-not-allowed ${mode === item.id ? 'border-[var(--accent)] bg-[var(--accent-soft)]/30 text-[var(--ink)]' : 'border-[var(--border)] text-[var(--muted)] hover:bg-[var(--page)]'}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center py-5">
        <div
          className="grid h-56 w-56 place-items-center rounded-full p-2 sm:h-64 sm:w-64 lg:h-72 lg:w-72"
          style={{ background: `conic-gradient(var(--accent) ${progress}%, var(--border) ${progress}% 100%)` }}
          role="img"
          aria-label={`${formatTime(displaySeconds)} ${selectedMode.label} timer`}
        >
          <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[var(--surface)]">
            <span className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              {isComplete ? 'Completed' : isRunning ? 'Stay focused' : 'Ready when you are'}
            </span>
            <span className="text-5xl font-semibold tracking-tight text-[var(--ink)] tabular-nums sm:text-6xl">{formatTime(displaySeconds)}</span>
            <span className="mt-3 text-sm text-[var(--muted)]">{selectedMode.label}</span>
          </div>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={isRunning ? handlePause : handleStart}
            disabled={!selectedSubjectId || (!isRunning && isComplete)}
            className="min-w-36 rounded-full bg-[var(--ink)] px-8 py-3.5 text-sm font-semibold text-[var(--page)] transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isRunning ? 'Pause' : isComplete ? 'Completed' : elapsedMs > 0 || remainingSeconds < selectedMode.duration ? 'Resume' : 'Start session'}
          </button>

          {mode === 'stopwatch' && (
            <button
              type="button"
              onClick={handleFinishStopwatch}
              disabled={isComplete || displaySeconds === 0}
              className="rounded-full border border-[var(--accent)] px-5 py-3.5 text-sm font-medium text-[var(--ink)] transition hover:bg-[var(--accent-soft)]/20 disabled:opacity-40"
            >
              Finish session
            </button>
          )}

          <button type="button" onClick={handleReset} className="rounded-full border border-[var(--border)] px-6 py-3.5 text-sm font-medium text-[var(--ink)] transition hover:bg-[var(--page)]">Reset</button>
        </div>

        {!subjects.length && <p className="mt-5 text-center text-sm text-[var(--muted)]">Add a subject before starting your first session.</p>}
        {isComplete && <p role="status" className="mt-5 text-sm font-medium text-[var(--accent)]">Session recorded. Nice work!</p>}
      </div>
    </section>
  )
}

export default FocusTimer
