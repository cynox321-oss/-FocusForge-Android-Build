
import BrandWordmark from './BrandWordmark'

function Footer({ onStart }) {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] px-6 pb-8 pt-16 sm:px-8 md:px-16">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-12 pb-14 md:grid-cols-[1.5fr_1fr_1fr]">

          {/* Brand */}
          <div>
            <a
              href="#"
              className="text-3xl font-bold tracking-tight text-[var(--ink)]"
            >
              <BrandWordmark />
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
              Turn focused study sessions into meaningful progress.
              Build consistency, track your learning and keep moving forward.
            </p>

            <p className="mt-6 text-sm font-semibold text-[var(--ink)]">
              Study. Earn. Rise.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              Explore
            </h3>

            <nav className="flex flex-col items-start gap-4">
              <a href="#about" className="nav-link text-sm">About</a>
              <a href="#features" className="nav-link text-sm">Features</a>
              <a href="#progress" className="nav-link text-sm">Progress</a>
            </nav>
          </div>

          {/* Get started */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              Your workspace
            </h3>

            <p className="mb-5 text-sm leading-relaxed text-[var(--muted)]">
              Ready to make your study time count?
            </p>

            <button
              type="button"
              onClick={onStart}
              className="rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-medium text-[var(--page)] transition hover:opacity-80"
            >
              Open FocusForge ↗
            </button>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs text-[var(--muted)]">
            © {new Date().getFullYear()} FocusForge. All rights reserved.
          </p>

          <p className="text-xs font-medium text-[var(--ink)]">
            Made by Karan Kousik.
          </p>

          <a
            href="#home"
            className="text-xs text-[var(--muted)] transition hover:text-[var(--accent)]"
          >
            Back to top ↑
          </a>

        </div>

      </div>
    </footer>
  )
}

export default Footer
