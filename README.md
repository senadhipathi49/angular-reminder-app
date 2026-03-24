# Reminder App — Frontend Developer Task

A reminder management app built with **Angular 17** and **RxJS**.

## Features

- ✅ Live running clock (real-time)
- ⚡ Fast mode — 1 minute passes per real second (click the clock icon)
- ➕ Add reminders with a title and time
- ✔️ Auto strike-through when reminder time is crossed
- 🗑 Delete individual reminders
- Reminders auto-sort by time
- Smooth animations & polished dark UI

## Quick Preview (no build needed)

Open `preview.html` directly in your browser — no npm install required.

## Angular Setup

```bash
npm install
ng serve
```

Then open `http://localhost:4200`

## Tech Stack

- Angular 17 (standalone components)
- RxJS `interval` + `BehaviorSubject` + `takeUntil` for clock management
- SCSS with CSS custom properties
- Google Fonts — Sora + JetBrains Mono

## Design Decisions

- **Virtual clock approach**: Instead of reading `new Date()` every tick, a `virtualMinutes` counter is maintained. In fast mode it increments by 1 per second; in normal mode it syncs from the real clock. This makes fast mode simple and predictable without fighting wall-clock drift.
- **RxJS `takeUntil` pattern**: The `interval` subscription is torn down via `destroy$` subject in `ngOnDestroy` — standard Angular memory leak prevention.
- **Reactive reminder checking**: Every clock tick runs `checkReminders()` which compares each reminder's stored minutes against `virtualMinutes` — simple O(n) scan, clean and obvious.
- **Sort on insert**: Reminders are sorted by time whenever a new one is added, keeping the list tidy without needing a pipe.
