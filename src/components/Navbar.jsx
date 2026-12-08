import { useState } from 'react'
import BrandWordmark from './BrandWordmark'

function Navbar({ theme, toggleTheme, onGetStarted }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const closeMobileMenu = () => setMobileMenuOpen(false)

  const navigationLinks = [
    { href: '#features', label: 'Features' },
    { href: '#progress', label: 'Progress' },
    { href: '#about', label: 'About' },
  ]

  return (
    <header className="relative z-30">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-6 py-5 sm:px-8 md:px-12 lg:px-16"
      >
        <a
          href="#home"
          onClick={closeMobileMenu}
          className="shrink-0 text-2xl font-bold tracking-tight text-[var(--ink)]"
          aria-label="FocusForge home"
        >
          <BrandWordmark />
        </a>

        <div className="hidden items-center gap-9 text-sm md:flex">
          {navigationLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-3 lg:gap-4">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="theme-toggle"
          >
            {theme === 'light' ? '☾' : '☀'}
          </button>

          <button
            type="button"
            onClick={onGetStarted}
            className="hidden rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-medium text-[var(--page)] transition duration-200 hover:-translate-y-0.5 hover:opacity-90 sm:block"
          >
            Get started ↗
          </button>

          <div className="hidden border-l border-[var(--border)] pl-4 text-right lg:block">
            <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
              Created by
            </p>
            <p className="whitespace-nowrap text-xs font-semibold text-[var(--ink)]">
              Karan Kousik
            </p>
          </div>

          <button
            type="button"
            className="mobile-menu-toggle md:hidden"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            <span aria-hidden="true">{mobileMenuOpen ? '×' : '☰'}</span>
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="absolute inset-x-4 top-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-[0_18px_50px_#00000020] md:hidden"
        >
          <div className="flex flex-col">
            {navigationLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className="rounded-xl px-4 py-3 text-sm text-[var(--ink)] transition hover:bg-[var(--accent-soft)]/15"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                closeMobileMenu()
                onGetStarted()
              }}
              className="mt-2 rounded-xl bg-[var(--ink)] px-4 py-3 text-left text-sm font-medium text-[var(--page)]"
            >
              Open your workspace ↗
            </button>
            <p className="px-4 pb-1 pt-4 text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
              Created by Karan Kousik
            </p>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
