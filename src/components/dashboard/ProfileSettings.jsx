
import { useState } from 'react'

const STORAGE_KEY = 'focusforge-profile'

function loadProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))

    return {
      displayName:
        typeof saved?.displayName === 'string'
          ? saved.displayName
          : '',
      preferredMode: ['pomodoro', 'deepWork', 'stopwatch'].includes(
        saved?.preferredMode
      )
        ? saved.preferredMode
        : 'pomodoro',
    }
  } catch {
    return {
      displayName: '',
      preferredMode: 'pomodoro',
    }
  }
}

function getInitials(name) {
  return name.trim().split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('') || 'S'
}

function ProfileSettings() {
  const [profile, setProfile] = useState(loadProfile)
  const [saved, setSaved] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()

    const cleanName = profile.displayName.trim()

    if (!cleanName || cleanName.length > 30) return

    const updatedProfile = {
      displayName: cleanName,
      preferredMode: profile.preferredMode,
    }

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedProfile)
      )

      setProfile(updatedProfile)
window.dispatchEvent(new Event('focusforge-profile-updated'))
setSaved(true)
    } catch {
      setSaved(false)
    }
  }

  return (
    <section id="profile" className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
      <h2 className="text-2xl font-semibold text-[var(--ink)]">
        Your profile
      </h2>

      <p className="mt-1 text-sm text-[var(--muted)]">
        Personalise your FocusForge workspace.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        <div className="flex items-center gap-4 rounded-xl bg-[var(--page)] p-5">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-[var(--ink)] text-xl font-semibold text-[var(--page)]">
            {getInitials(profile.displayName)}
          </div>

          <div>
            <p className="font-semibold text-[var(--ink)]">
              {profile.displayName || 'Your name'}
            </p>
            <p className="text-xs text-[var(--muted)]">
              FocusForge member
            </p>
          </div>
        </div>

        <div>
          <label htmlFor="profile-name" className="mb-2 block text-sm font-medium text-[var(--ink)]">
            Display name
          </label>

          <input
            id="profile-name"
            value={profile.displayName}
            onChange={(event) => {
              setProfile((current) => ({
                ...current,
                displayName: event.target.value,
              }))
              setSaved(false)
            }}
            maxLength={30}
            required
            placeholder="Enter your display name"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--page)] px-4 py-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
          />
        </div>

        <div>
          <label htmlFor="preferred-mode" className="mb-2 block text-sm font-medium text-[var(--ink)]">
            Preferred focus mode
          </label>

          <select
            id="preferred-mode"
            value={profile.preferredMode}
            onChange={(event) => {
              setProfile((current) => ({
                ...current,
                preferredMode: event.target.value,
              }))
              setSaved(false)
            }}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--page)] px-4 py-3 text-sm text-[var(--ink)]"
          >
            <option value="pomodoro">Pomodoro — 25 minutes</option>
            <option value="deepWork">Deep Work — 50 minutes</option>
            <option value="stopwatch">Stopwatch</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-[var(--page)] hover:opacity-80"
        >
          Save profile
        </button>

        {saved && (
          <p role="status" className="text-center text-sm text-[var(--accent)]">
            Profile saved successfully.
          </p>
        )}
      </form>
    </section>
  )
}

export default ProfileSettings
