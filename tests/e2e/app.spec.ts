import { expect, test } from '@playwright/test';

test.describe('Habit Tracker app', () => {
  test('shows the splash screen and redirects unauthenticated users to /login', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByTestId('splash-screen')).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('redirects authenticated users from / to /dashboard', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem(
        'habit-tracker-session',
        JSON.stringify({ userId: 'user-1', email: 'member@example.com' }),
      );
    });

    await page.goto('/');

    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByTestId('dashboard-page')).toBeVisible();
  });

  test('prevents unauthenticated access to /dashboard', async ({ page }) => {
    await page.goto('/dashboard');

    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByTestId('auth-login-submit')).toBeVisible();
  });

  test('signs up a new user and lands on the dashboard', async ({ page }) => {
    await page.goto('/signup');

    await page.getByTestId('auth-signup-email').fill('signup-e2e@example.com');
    await page.getByTestId('auth-signup-password').fill('password123');
    await page.getByTestId('auth-signup-submit').click();

    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByTestId('dashboard-page')).toBeVisible();
  });

  test('logs in an existing user and loads only that user\'s habits', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem(
        'habit-tracker-users',
        JSON.stringify([
          {
            id: 'user-1',
            email: 'member@example.com',
            password: 'password123',
            createdAt: '2026-04-29T00:00:00.000Z',
          },
          {
            id: 'user-2',
            email: 'other@example.com',
            password: 'password123',
            createdAt: '2026-04-29T00:00:00.000Z',
          },
        ]),
      );

      localStorage.setItem(
        'habit-tracker-habits',
        JSON.stringify([
          {
            id: 'habit-1',
            userId: 'user-1',
            name: 'Drink Water',
            description: 'Stay hydrated',
            frequency: 'daily',
            createdAt: '2026-04-29T00:00:00.000Z',
            completions: [],
          },
          {
            id: 'habit-2',
            userId: 'user-2',
            name: 'Read Books',
            description: 'Read every night',
            frequency: 'daily',
            createdAt: '2026-04-29T00:00:00.000Z',
            completions: [],
          },
        ]),
      );
    });

    await page.goto('/login');
    await page.getByTestId('auth-login-email').fill('member@example.com');
    await page.getByTestId('auth-login-password').fill('password123');
    await page.getByTestId('auth-login-submit').click();

    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByTestId('habit-card-drink-water')).toBeVisible();
    await expect(page.locator('[data-testid="habit-card-read-books"]')).toHaveCount(0);
  });

  test('creates a habit from the dashboard', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem(
        'habit-tracker-session',
        JSON.stringify({ userId: 'user-1', email: 'member@example.com' }),
      );
      localStorage.setItem(
        'habit-tracker-users',
        JSON.stringify([
          {
            id: 'user-1',
            email: 'member@example.com',
            password: 'password123',
            createdAt: '2026-04-29T00:00:00.000Z',
          },
        ]),
      );
    });

    await page.goto('/dashboard');
    await expect(page.getByTestId('dashboard-page')).toBeVisible();

    await page.getByTestId('create-habit-button').click();
    await page.getByTestId('habit-name-input').fill('Drink Water');
    await page.getByTestId('habit-description-input').fill('Stay hydrated');
    await page.getByTestId('habit-save-button').click();

    await expect(page.getByTestId('habit-card-drink-water')).toBeVisible();
  });

  test('completes a habit for today and updates the streak', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem(
        'habit-tracker-session',
        JSON.stringify({ userId: 'user-1', email: 'member@example.com' }),
      );
      localStorage.setItem(
        'habit-tracker-users',
        JSON.stringify([
          {
            id: 'user-1',
            email: 'member@example.com',
            password: 'password123',
            createdAt: '2026-04-29T00:00:00.000Z',
          },
        ]),
      );
      localStorage.setItem(
        'habit-tracker-habits',
        JSON.stringify([
          {
            id: 'habit-1',
            userId: 'user-1',
            name: 'Drink Water',
            description: 'Stay hydrated',
            frequency: 'daily',
            createdAt: '2026-04-29T00:00:00.000Z',
            completions: [],
          },
        ]),
      );
    });

    await page.goto('/dashboard');
    await page.getByTestId('habit-complete-drink-water').click();

    await expect(page.getByTestId('habit-streak-drink-water')).toHaveText('1');
  });

  test('persists session and habits after page reload', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem(
        'habit-tracker-session',
        JSON.stringify({ userId: 'user-1', email: 'member@example.com' }),
      );
      localStorage.setItem(
        'habit-tracker-users',
        JSON.stringify([
          {
            id: 'user-1',
            email: 'member@example.com',
            password: 'password123',
            createdAt: '2026-04-29T00:00:00.000Z',
          },
        ]),
      );
      localStorage.setItem(
        'habit-tracker-habits',
        JSON.stringify([
          {
            id: 'habit-1',
            userId: 'user-1',
            name: 'Drink Water',
            description: 'Stay hydrated',
            frequency: 'daily',
            createdAt: '2026-04-29T00:00:00.000Z',
            completions: ['2026-04-29'],
          },
        ]),
      );
    });

    await page.goto('/dashboard');
    await expect(page.getByTestId('habit-card-drink-water')).toBeVisible();

    await page.reload();

    await expect(page.getByTestId('dashboard-page')).toBeVisible();
    await expect(page.getByTestId('habit-card-drink-water')).toBeVisible();
    await expect(page.getByTestId('habit-streak-drink-water')).toHaveText('1');
  });

  test('logs out and redirects to /login', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem(
        'habit-tracker-session',
        JSON.stringify({ userId: 'user-1', email: 'member@example.com' }),
      );
      localStorage.setItem(
        'habit-tracker-users',
        JSON.stringify([
          {
            id: 'user-1',
            email: 'member@example.com',
            password: 'password123',
            createdAt: '2026-04-29T00:00:00.000Z',
          },
        ]),
      );
    });

    await page.goto('/dashboard');
    await page.getByTestId('auth-logout-button').click();

    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByTestId('auth-login-submit')).toBeVisible();
  });

  test('loads the cached app shell when offline after the app has been loaded once', async ({ page, context }) => {
    await page.addInitScript(() => {
      localStorage.setItem(
        'habit-tracker-session',
        JSON.stringify({ userId: 'user-1', email: 'member@example.com' }),
      );
      localStorage.setItem(
        'habit-tracker-users',
        JSON.stringify([
          {
            id: 'user-1',
            email: 'member@example.com',
            password: 'password123',
            createdAt: '2026-04-29T00:00:00.000Z',
          },
        ]),
      );
      localStorage.setItem(
        'habit-tracker-habits',
        JSON.stringify([
          {
            id: 'habit-1',
            userId: 'user-1',
            name: 'Drink Water',
            description: 'Stay hydrated',
            frequency: 'daily',
            createdAt: '2026-04-29T00:00:00.000Z',
            completions: [],
          },
        ]),
      );
    });

    await page.goto('/dashboard');
    await expect(page.getByTestId('dashboard-page')).toBeVisible();

    await page.reload();
    await expect(page.getByTestId('dashboard-page')).toBeVisible();

    await context.setOffline(true);
    await page.reload();

    await expect(page.getByTestId('dashboard-page')).toBeVisible();
    await expect(page.getByTestId('habit-card-drink-water')).toBeVisible();
    await context.setOffline(false);
  });
});