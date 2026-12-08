
function Settings({ theme, toggleTheme }) {
  const isDark = theme === 'dark'

  return (
    <section id="settings" className="space-y-6">
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
          Preferences
        </p>

        <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink)]">
          Settings
        </h2>

        <p className="mt-1 text-sm text-[var(--muted)]">
          Make your study environment feel right.
        </p>
      </div>

      {/* Appearance */}
      <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="flex items-start gap-4">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)]/25 text-xl text-[var(--accent)]">
            {isDark ? '☾' : '☀'}
          </div>

          <div>
            <h3 className="font-semibold text-[var(--ink)]">
              Appearance
            </h3>

            <p className="mt-1 text-sm text-[var(--muted)]">
              Choose the appearance of your FocusForge workspace.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border)] p-4">
          <div>
            <p className="text-sm font-medium text-[var(--ink)]">
              {isDark ? 'Dark mode' : 'Light mode'}
            </p>

            <p className="mt-1 text-xs text-[var(--muted)]">
              Currently active across the application.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-medium text-[var(--page)] transition hover:opacity-80"
          >
            Switch to {isDark ? 'Light' : 'Dark'}
          </button>
        </div>

        <p className="mt-4 text-xs text-[var(--muted)]">
          Your theme preference is saved on this device.
        </p>
      </article>

      {/* About */}
      <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="flex items-center gap-4">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--accent-soft)]/25 text-xl text-[var(--accent)]">
            ◈
          </div>

          <div>
            <h3 className="font-semibold text-[var(--ink)]">
              About FocusForge
            </h3>

            <p className="mt-1 text-sm text-[var(--muted)]">
              Study. Earn. Rise.
            </p>
          </div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-[var(--muted)]">
          FocusForge helps you turn focused study sessions
          into measurable progress, achievements and better
          study habits.
        </p>
      </article>
    </section>
  )
}

export default Settings
