
# Habit Tracker PWA

Mobile-first Habit Tracker Progressive Web App built with Next.js App Router, React, TypeScript, Tailwind CSS, localStorage, Vitest, React Testing Library, and Playwright.

## Project Overview

This app supports local sign up, login, habit creation, habit editing, habit deletion with confirmation, daily completion toggles, current streak display, reload persistence, and basic PWA installation/offline behavior.

## Using The App

If you land on the login screen first, that is expected for unauthenticated users. Create a new account at `/signup`, then return to `/login` only if you want to test an existing account. The splash route `/` boots the app and redirects based on whether a valid local session exists.

## Setup

1. Install dependencies.

```bash
npm install
```

2. Start the development server.

```bash
npm run dev
```

## Run Instructions

Start the production server after building:

```bash
npm run build
npm run start
```

## Test Instructions

Run the required suites:

```bash
npm run test:unit
npm run test:integration
npm run test:e2e
npm run test
```

The unit command generates coverage output for `src/lib`.

## Local Persistence

The app stores all data in `localStorage` using these keys:

- `habit-tracker-users`
- `habit-tracker-session`
- `habit-tracker-habits`

Stored shapes follow the technical requirements exactly:

- Users: `{ id, email, password, createdAt }`
- Session: `{ userId, email }` or `null`
- Habits: `{ id, userId, name, description, frequency: 'daily', createdAt, completions }`

## PWA Support

PWA support is implemented with:

- `public/manifest.json` for install metadata
- `public/sw.js` for service worker registration and app shell caching
- `public/icons/icon-192.png` and `public/icons/icon-512.png` for the manifest icon set

The root layout links the manifest and registers the service worker on the client. The service worker caches the app shell so the UI can reload offline after it has been opened once.

## Trade-offs and Limitations

- Authentication is intentionally local and deterministic; passwords are stored locally because the stage explicitly forbids remote auth.
- Offline support is scoped to the cached shell and already visited routes, not a full offline data sync system.
- The service worker strategy favors simplicity and predictability over advanced update workflows.

## Required Test File Map

- `tests/unit/slug.test.ts` verifies `getHabitSlug` normalization and sanitization.
- `tests/unit/validators.test.ts` verifies habit name validation and error messages.
- `tests/unit/streaks.test.ts` verifies `calculateCurrentStreak` behavior, including duplicate removal and streak break logic.
- `tests/unit/habits.test.ts` verifies `toggleHabitCompletion` add/remove behavior and immutability.
- `tests/integration/auth-flow.test.tsx` verifies signup and login form behavior, including duplicate and invalid credential handling.
- `tests/integration/habit-form.test.tsx` verifies create, edit, delete, and completion flows through the dashboard UI.
- `tests/e2e/app.spec.ts` verifies routing, auth, persistence, offline shell loading, and dashboard behavior end to end.

## Scripts

- `npm run dev` - start the Next.js development server
- `npm run build` - build the app
- `npm run start` - start the production server
- `npm run test:unit` - run Vitest unit tests with coverage
- `npm run test:integration` - run Vitest integration tests
- `npm run test:e2e` - run Playwright end-to-end tests
- `npm run test` - run all required tests
