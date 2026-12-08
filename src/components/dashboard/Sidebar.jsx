
import { useEffect, useState } from 'react'
import BrandWordmark from '../BrandWordmark'

const navigation = [
  { label: 'Dashboard', icon: '⌂', href: '#dashboard' },
  { label: 'Focus Timer', icon: '◷', href: '#timer' },
  { label: 'Tasks', icon: '☑', href: '#tasks' },
  { label: 'Daily Goals', icon: '◎', href: '#daily-goal' },
  { label: 'Study Planner', icon: '▧', href: '#study-planner' },
  { label: 'Subjects', icon: '▤', href: '#subjects' },
  { label: 'Study Calendar', icon: '▦', href: '#study-calendar' },
  { label: 'Daily Quests', icon: '⚑', href: '#quests' },
  { label: 'Session History', icon: '◴', href: '#history' },
  { label: 'Achievements', icon: '✦', href: '#achievements' },
  { label: 'Analytics', icon: '▥', href: '#analytics' },
  { label: 'My Profile', icon: '◎', href: '#profile' },
]

function Sidebar({ onBackToHome }) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('dashboard')

  const closeSidebar = () => setIsOpen(false)

  const handleBackToHome = () => {
    closeSidebar()
    onBackToHome?.()
  }

  // Keep the mobile drawer keyboard-accessible and prevent background scrolling.
  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeSidebar()
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  useEffect(() => {
    const sections = [
      ...navigation,
      { href: '#settings' },
      { href: '#data-backup' },
    ]

    const updateActiveSection = () => {
      let currentSection = 'dashboard'

      sections.forEach((item) => {
        const element = document.querySelector(item.href)

        if (element && element.getBoundingClientRect().top <= 180) {
          currentSection = item.href.slice(1)
        }
      })

      setActiveSection(currentSection)
    }

    updateActiveSection()

    window.addEventListener('scroll', updateActiveSection, {
      passive: true,
    })

    window.addEventListener('hashchange', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('hashchange', updateActiveSection)
    }
  }, [])

  const activeClass =
    'bg-[var(--accent-soft)]/30 text-[var(--ink)]'

  const inactiveClass =
    'text-[var(--muted)] hover:bg-[var(--page)] hover:text-[var(--ink)]'

  return (
    <>
      {/* Mobile menu */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        className="fixed left-4 top-4 z-30 grid h-11 w-11 place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-xl text-[var(--ink)] shadow-sm lg:hidden"
      >
        ☰
      </button>

      {/* Mobile backdrop */}
      {isOpen && (
        <button
          type="button"
          onClick={closeSidebar}
          aria-label="Close navigation menu"
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 shrink-0 flex-col border-r border-[var(--border)] bg-[var(--surface)] px-5 py-6 transition-transform duration-300 ease-out lg:sticky lg:top-0 lg:h-screen lg:!translate-x-0 ${
  isOpen ? 'translate-x-0' : '-translate-x-full'
}`}
      >
        {/* Brand */}
        <div className="mb-12 flex items-center justify-between">
          <button
            type="button"
            onClick={handleBackToHome}
            className="text-2xl font-bold tracking-tight text-[var(--ink)]"
          >
            <BrandWordmark />
          </button>

          <button
            type="button"
            onClick={closeSidebar}
            aria-label="Close navigation menu"
            className="grid h-9 w-9 place-items-center rounded-lg text-xl text-[var(--muted)] transition hover:bg-[var(--page)] lg:hidden"
          >
            ×
          </button>
        </div>

        <div className="mb-4 px-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
          Workspace
        </div>

        {/* Main navigation */}
        <nav
          aria-label="Workspace navigation"
          className="workspace-nav-scroll flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto overscroll-contain pr-1"
        >
          {navigation.map((item) => {
            const isActive =
              activeSection === item.href.slice(1)

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => {
                  setActiveSection(item.href.slice(1))
                  closeSidebar()
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`group flex min-h-11 items-center gap-4 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive ? activeClass : inactiveClass
                }`}
              >
                <span className="grid w-5 place-items-center text-lg">
                  {item.icon}
                </span>

                {item.label}

                {isActive && (
                  <span className="ml-auto h-2 w-2 rounded-full bg-[var(--accent)]" />
                )}
              </a>
            )
          })}
        </nav>

        {/* Bottom navigation */}
        <div className="mt-auto border-t border-[var(--border)] pt-5">

          <a
            href="#data-backup"
            onClick={() => {
              setActiveSection('data-backup')
              closeSidebar()
            }}
            aria-current={activeSection === 'data-backup' ? 'location' : undefined}
            className={`mb-2 flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium transition ${
              activeSection === 'data-backup' ? activeClass : inactiveClass
            }`}
          >
            <span className="grid w-5 place-items-center text-lg">↓</span>
            Data & backup
          </a>

          <a
            href="#settings"
            onClick={() => {
              setActiveSection('settings')
              closeSidebar()
            }}
            aria-current={
              activeSection === 'settings' ? 'location' : undefined
            }
            className={`flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium transition ${
              activeSection === 'settings'
                ? activeClass
                : inactiveClass
            }`}
          >
            <span className="grid w-5 place-items-center text-lg">
              ⚙
            </span>

            Settings

            {activeSection === 'settings' && (
              <span className="ml-auto h-2 w-2 rounded-full bg-[var(--accent)]" />
            )}
          </a>

          <button
            type="button"
            onClick={handleBackToHome}
            className="mt-2 flex w-full items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium text-[var(--muted)] transition hover:bg-[var(--page)] hover:text-[var(--ink)]"
          >
            <span className="grid w-5 place-items-center text-lg">
              ←
            </span>

            Back to Home
          </button>

          <p className="mt-5 px-4 text-xs leading-relaxed text-[var(--muted)]">
            <BrandWordmark className="text-xs" />
            <br />
            Study. Earn. Rise.
          </p>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
