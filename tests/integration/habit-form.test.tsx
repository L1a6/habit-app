import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import DashboardClient from '../../src/components/dashboard/DashboardClient';
import { getTodayIsoDate } from '../../src/lib/storage';

const { replaceMock } = vi.hoisted(() => ({
  replaceMock: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    replace: replaceMock,
    push: replaceMock,
    prefetch: vi.fn(),
  }),
}));

function seedSession(userId = 'user-1', email = 'member@example.com') {
  window.localStorage.setItem(
    'habit-tracker-users',
    JSON.stringify([
      {
        id: userId,
        email,
        password: 'password123',
        createdAt: '2026-04-29T00:00:00.000Z',
      },
    ]),
  );

  window.localStorage.setItem('habit-tracker-session', JSON.stringify({ userId, email }));
}

describe('habit form', () => {
  beforeEach(() => {
    window.localStorage.clear();
    replaceMock.mockReset();
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  test('shows a validation error when habit name is empty', async () => {
    seedSession();

    render(<DashboardClient />);

    await screen.findByTestId('dashboard-page');

    fireEvent.click(screen.getByTestId('create-habit-button'));
    fireEvent.click(screen.getByTestId('habit-save-button'));

    expect(screen.getByRole('alert')).toHaveTextContent('Habit name is required');
  });

  test('creates a new habit and renders it in the list', async () => {
    seedSession();

    render(<DashboardClient />);

    await screen.findByTestId('dashboard-page');

    fireEvent.click(screen.getByTestId('create-habit-button'));
    fireEvent.change(screen.getByTestId('habit-name-input'), { target: { value: 'Drink Water' } });
    fireEvent.change(screen.getByTestId('habit-description-input'), { target: { value: 'Stay hydrated' } });
    fireEvent.click(screen.getByTestId('habit-save-button'));

    expect(await screen.findByTestId('habit-card-drink-water')).toBeInTheDocument();
  });

  test('edits an existing habit and preserves immutable fields', async () => {
    const userId = 'user-1';
    const createdAt = '2026-04-29T00:00:00.000Z';
    seedSession(userId);
    window.localStorage.setItem(
      'habit-tracker-habits',
      JSON.stringify([
        {
          id: 'habit-1',
          userId,
          name: 'Read Books',
          description: 'Read daily',
          frequency: 'daily',
          createdAt,
          completions: ['2026-04-28'],
        },
      ]),
    );

    render(<DashboardClient />);

    await screen.findByTestId('dashboard-page');

    fireEvent.click(screen.getByTestId('habit-edit-read-books'));
    fireEvent.change(screen.getByTestId('habit-name-input'), { target: { value: 'Read Books Daily' } });
    fireEvent.change(screen.getByTestId('habit-description-input'), { target: { value: 'Updated description' } });
    fireEvent.click(screen.getByTestId('habit-save-button'));

    const habits = JSON.parse(window.localStorage.getItem('habit-tracker-habits') ?? '[]');
    expect(habits).toHaveLength(1);
    expect(habits[0]).toMatchObject({
      id: 'habit-1',
      userId,
      name: 'Read Books Daily',
      description: 'Updated description',
      frequency: 'daily',
      createdAt,
      completions: ['2026-04-28'],
    });
  });

  test('deletes a habit only after explicit confirmation', async () => {
    const userId = 'user-1';
    seedSession(userId);
    window.localStorage.setItem(
      'habit-tracker-habits',
      JSON.stringify([
        {
          id: 'habit-1',
          userId,
          name: 'Read Books',
          description: 'Read daily',
          frequency: 'daily',
          createdAt: '2026-04-29T00:00:00.000Z',
          completions: [],
        },
      ]),
    );

    render(<DashboardClient />);

    await screen.findByTestId('dashboard-page');

    fireEvent.click(screen.getByTestId('habit-delete-read-books'));
    expect(screen.getByTestId('confirm-delete-button')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('confirm-delete-button'));

    await waitFor(() => expect(screen.queryByTestId('habit-card-read-books')).not.toBeInTheDocument());
  });

  test('toggles completion and updates the streak display', async () => {
    const userId = 'user-1';
    seedSession(userId);
    window.localStorage.setItem(
      'habit-tracker-habits',
      JSON.stringify([
        {
          id: 'habit-1',
          userId,
          name: 'Drink Water',
          description: 'Stay hydrated',
          frequency: 'daily',
          createdAt: '2026-04-29T00:00:00.000Z',
          completions: [],
        },
      ]),
    );

    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-04-29T12:00:00.000Z'));

    render(<DashboardClient />);

    await screen.findByTestId('dashboard-page');

    fireEvent.click(screen.getByTestId('habit-complete-drink-water'));

    await waitFor(() => expect(screen.getByTestId('habit-streak-drink-water')).toHaveTextContent('1'));
    expect(screen.getByTestId('habit-complete-drink-water')).toHaveTextContent('Unmark today');

    vi.useRealTimers();
  });
});