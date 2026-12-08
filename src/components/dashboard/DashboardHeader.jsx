
import { useEffect, useState } from 'react'

function loadProfile() {
  try {
    const saved = JSON.parse(
      localStorage.getItem('focusforge-profile')
    )

    return {
      displayName:
        typeof saved?.displayName === 'string'
          ? saved.displayName
          : '',
      preferredMode: saved?.preferredMode || 'pomodoro',
    }
  } catch {
    return {
      displayName: '',
      preferredMode: 'pomodoro',
    }
  }
}

function DashboardHeader({ theme, toggleTheme }) {
  const [profile, setProfile] = useState(loadProfile)
  const [name, setName] = useState(
    () => loadProfile().displayName
  )
  const [isEditing, setIsEditing] = useState(
    () => !loadProfile().displayName
  )

  const hour = new Date().getHours()

  const greeting =
    hour < 12 ? 'Good morning' :
    hour < 17 ? 'Good afternoon' :
    'Good evening'

  const today = new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date())

  // Keep the header updated if the name changes in Profile Settings.
  useEffect(() => {
    const syncProfile = () => {
      const updated = loadProfile()
      setProfile(updated)
      setName(updated.displayName)
      setIsEditing(!updated.displayName)
    }

    window.addEventListener(
      'focusforge-profile-updated',
      syncProfile
    )

    return () => {
      window.removeEventListener(
        'focusforge-profile-updated',
        syncProfile
      )
    }
  }, [])

  // Save display name offline.
  const handleSaveName = (event) => {
    event.preventDefault()

    const cleanName = name.trim()

    if (!cleanName || cleanName.length > 30) return

    const updatedProfile = {
      ...profile,
      displayName: cleanName,
    }

    try {
      localStorage.setItem(
        'focusforge-profile',
        JSON.stringify(updatedProfile)
      )

      setProfile(updatedProfile)
      setName(cleanName)
      setIsEditing(false)

      window.dispatchEvent(
        new Event('focusforge-profile-updated')
      )
    } catch {
      alert('Unable to save your name. Please try again.')
    }
  }

  return (
    <header className="flex flex-col gap-6 border-b border-[var(--border)] px-6 pb-7 pt-20 sm:flex-row sm:items-center sm:justify-between lg:px-10 lg:pb-8 lg:pt-8">

      <div>
        {/* Personalised greeting */}
        {isEditing ? (
          <form
            onSubmit={handleSaveName}
            className="mb-4 max-w-md"
          >
            <label
              htmlFor="welcome-name"
              className="mb-2 block text-sm font-medium text-[var(--accent)]"
            >
              Welcome to FocusForge! 👋
            </label>

            <div className="flex flex-wrap gap-2">
              <input
                id="welcome-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="What should we call you?"
                maxLength={30}
                required
                autoFocus
                className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />

              <button
                type="submit"
                className="rounded-xl bg-[var(--ink)] px-4 py-2.5 text-sm font-semibold text-[var(--page)] transition hover:opacity-80"
              >
                Save
              </button>
            </div>
          </form>
        ) : (
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <p className="text-sm font-medium text-[var(--accent)]">
              {greeting}, {profile.displayName} 👋
            </p>

            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="text-xs text-[var(--muted)] underline underline-offset-4 transition hover:text-[var(--ink)]"
            >
              Edit name
            </button>
          </div>
        )}

        <h1 className="text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
          Your study space
        </h1>

        <p className="mt-2 text-sm text-[var(--muted)]">
          A clearer view of what matters today.
        </p>
      </div>

      {/* Date and theme */}
      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <div className="text-left sm:text-right">
          <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
            Today
          </p>

          <p className="mt-1 text-sm font-semibold text-[var(--ink)]">
            {today}
          </p>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          className="theme-toggle"
        >
          {theme === 'light' ? '☾' : '☀'}
        </button>
      </div>
    </header>
  )
}

export default DashboardHeader
