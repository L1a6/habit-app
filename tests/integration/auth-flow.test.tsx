import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import SignupForm from '../../src/components/auth/SignupForm';
import LoginForm from '../../src/components/auth/LoginForm';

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

describe('auth flow', () => {
  beforeEach(() => {
    window.localStorage.clear();
    replaceMock.mockReset();
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  test('submits the signup form and creates a session', async () => {
    render(<SignupForm />);

    fireEvent.change(screen.getByTestId('auth-signup-email'), { target: { value: 'new-user@example.com' } });
    fireEvent.change(screen.getByTestId('auth-signup-password'), { target: { value: 'password123' } });
    fireEvent.click(screen.getByTestId('auth-signup-submit'));

    await waitFor(() => expect(replaceMock).toHaveBeenCalledWith('/dashboard'));

    const session = JSON.parse(window.localStorage.getItem('habit-tracker-session') ?? 'null');
    expect(session).toEqual({
      userId: expect.any(String),
      email: 'new-user@example.com',
    });
  });

  test('shows an error for duplicate signup email', () => {
    window.localStorage.setItem(
      'habit-tracker-users',
      JSON.stringify([
        {
          id: 'user-1',
          email: 'existing@example.com',
          password: 'password123',
          createdAt: '2026-04-29T00:00:00.000Z',
        },
      ]),
    );

    render(<SignupForm />);

    fireEvent.change(screen.getByTestId('auth-signup-email'), { target: { value: 'existing@example.com' } });
    fireEvent.change(screen.getByTestId('auth-signup-password'), { target: { value: 'password123' } });
    fireEvent.click(screen.getByTestId('auth-signup-submit'));

    expect(screen.getByRole('alert')).toHaveTextContent('User already exists');
  });

  test('submits the login form and stores the active session', async () => {
    window.localStorage.setItem(
      'habit-tracker-users',
      JSON.stringify([
        {
          id: 'user-2',
          email: 'member@example.com',
          password: 'password123',
          createdAt: '2026-04-29T00:00:00.000Z',
        },
      ]),
    );

    render(<LoginForm />);

    fireEvent.change(screen.getByTestId('auth-login-email'), { target: { value: 'member@example.com' } });
    fireEvent.change(screen.getByTestId('auth-login-password'), { target: { value: 'password123' } });
    fireEvent.click(screen.getByTestId('auth-login-submit'));

    await waitFor(() => expect(replaceMock).toHaveBeenCalledWith('/dashboard'));

    const session = JSON.parse(window.localStorage.getItem('habit-tracker-session') ?? 'null');
    expect(session).toEqual({ userId: 'user-2', email: 'member@example.com' });
  });

  test('shows an error for invalid login credentials', () => {
    window.localStorage.setItem(
      'habit-tracker-users',
      JSON.stringify([
        {
          id: 'user-3',
          email: 'member@example.com',
          password: 'password123',
          createdAt: '2026-04-29T00:00:00.000Z',
        },
      ]),
    );

    render(<LoginForm />);

    fireEvent.change(screen.getByTestId('auth-login-email'), { target: { value: 'member@example.com' } });
    fireEvent.change(screen.getByTestId('auth-login-password'), { target: { value: 'wrong-password' } });
    fireEvent.click(screen.getByTestId('auth-login-submit'));

    expect(screen.getByRole('alert')).toHaveTextContent('Invalid email or password');
  });
});