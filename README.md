# FocusForge v1.0.0

**Study. Earn. Rise.**

FocusForge is a browser-based study workspace built with React and Vite. It combines focused study timers, task planning, subject targets, daily goals, achievements and study analytics.

## Requirements

- Node.js compatible with the installed Vite version (Node 20.19+ or 22.12+ recommended).
- npm.

## Run locally

From this project folder, start the development server:

```bash
npm run dev
```

This project archive includes the installed Windows dependencies. If you remove `node_modules` or extract the source-only files elsewhere, restore the locked dependencies first with `npm ci`. Open the local URL printed by Vite. The application uses browser `localStorage`; use the same browser profile and origin to see the same saved workspace data.

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Features

- **Landing page:** Responsive navigation, a live local-time analog clock with its intentional hover tilt, a clock-shaped first “o” in the FocusForge wordmark, feature overview, a dedicated progress explainer and an About section.
- **Tasks:** Create, edit, complete, reopen and delete tasks. Tasks support optional notes, due dates and low / medium / high priority, and can be filtered by status.
- **Subjects:** Create and remove study subjects with weekly minute targets.
- **Weekly study planner:** Schedule recurring weekday sessions by subject, topic, start time, duration and focus mode. Edit or delete plans, with same-day overlap prevention.
- **Daily goal:** Set a daily focus target between 15 minutes and 12 hours.
- **Progression:** Earn Focus Points and XP from completed sessions, with per-session and per-day reward caps.
- **Daily quests and achievements:** Track daily study milestones and longer-term achievements.
- **History and analytics:** Review recent sessions, weekly focus activity, subject totals and a monthly study calendar.
- **Preferences:** Light / dark theme, display name and preferred timer mode.
- **Backup:** Export a JSON backup and restore it later. Schema version 3 backups include subjects, tasks, weekly study plans, sessions, quest claims and preferences. Version 1 and 2 backups from earlier builds remain importable.

## Data and privacy

FocusForge stores its working data in the browser's `localStorage`. It does not currently include an account system, cloud synchronisation or a remote database. Data is tied to the browser profile and origin used to open the app. Use **Settings → Data backup** to export a copy before clearing browser data or changing devices.

Stored data keys include:

- `focusforge-theme`
- `focusforge-daily-goal`
- `focusforge-subjects`
- `focusforge-tasks`
- `focusforge-weekly-plans`
- `focusforge-sessions`
- `focusforge-quest-claims`
- `focusforge-profile`

## Project structure

```text
src/
  components/
    dashboard/   Dashboard, timer, planner, tasks, analytics and settings
    BrandWordmark.jsx  Shared clock-shaped FocusForge wordmark
  utils/         Progression, achievement and quest calculations
  App.jsx        App state, persistence and page composition
  main.jsx       React entry point
  index.css      Theme tokens and global styles
public/          Static public assets (including supplied icon files)
```

## Notes

- The large analog clock on the landing page shows the computer’s local time. Its subtle hover tilt is intentional and should be preserved. The first “o” in the FocusForge wordmark is rendered as a small clock mark. The landing page navigation points to dedicated Features, Progress and About sections.
- The supplied favicon and icon assets are preserved unchanged.
- `npm run lint` runs Oxlint. Build verification is performed with `npm run build`.
