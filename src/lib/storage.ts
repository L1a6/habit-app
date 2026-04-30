import { toggleHabitCompletion } from './habits';
import { validateHabitName } from './validators';
import type { Session, User } from '../types/auth';
import type { Habit } from '../types/habit';

export const USERS_KEY = 'habit-tracker-users';
export const SESSION_KEY = 'habit-tracker-session';
export const HABITS_KEY = 'habit-tracker-habits';

export type AuthResult =
  | { success: true; user: User; session: Session }
  | { success: false; error: string };

export type HabitResult =
  | { success: true; habit: Habit }
  | { success: false; error: string };

function canUseLocalStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function readJson<T>(key: string, fallback: T): T {
  if (!canUseLocalStorage()) {
    return fallback;
  }

  const rawValue = window.localStorage.getItem(key);
  if (!rawValue) {
    return fallback;
  }

  try {
    return JSON.parse(rawValue) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (!canUseLocalStorage()) {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
}

function createId(prefix: string): string {
  if (typeof globalThis.crypto !== 'undefined' && 'randomUUID' in globalThis.crypto) {
    return globalThis.crypto.randomUUID();
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function getUsers(): User[] {
  return readJson<User[]>(USERS_KEY, []);
}

export function saveUsers(users: User[]): void {
  writeJson(USERS_KEY, users);
}

export function getSession(): Session | null {
  return readJson<Session | null>(SESSION_KEY, null);
}

export function saveSession(session: Session | null): void {
  if (!canUseLocalStorage()) {
    return;
  }

  if (session === null) {
    window.localStorage.removeItem(SESSION_KEY);
    return;
  }

  writeJson(SESSION_KEY, session);
}

export function getHabits(): Habit[] {
  return readJson<Habit[]>(HABITS_KEY, []);
}

export function saveHabits(habits: Habit[]): void {
  writeJson(HABITS_KEY, habits);
}

export function getTodayIsoDate(referenceDate = new Date()): string {
  return referenceDate.toISOString().slice(0, 10);
}

export function getCurrentUser(): User | null {
  const session = getSession();

  if (!session) {
    return null;
  }

  return getUsers().find((user) => user.id === session.userId) ?? null;
}

export function getUserHabits(userId: string): Habit[] {
  return getHabits().filter((habit) => habit.userId === userId);
}

export function findUserByEmail(email: string): User | null {
  return getUsers().find((user) => normalizeEmail(user.email) === normalizeEmail(email)) ?? null;
}

export function createUserAccount(email: string, password: string): AuthResult {
  const normalizedEmail = normalizeEmail(email);
  const normalizedPassword = password.trim();

  if (!normalizedEmail) {
    return { success: false, error: 'Email is required' };
  }

  if (!normalizedPassword) {
    return { success: false, error: 'Password is required' };
  }

  const existingUser = findUserByEmail(normalizedEmail);
  if (existingUser) {
    return { success: false, error: 'User already exists' };
  }

  const user: User = {
    id: createId('user'),
    email: normalizedEmail,
    password: normalizedPassword,
    createdAt: new Date().toISOString(),
  };

  const nextUsers = [...getUsers(), user];
  saveUsers(nextUsers);

  const session: Session = {
    userId: user.id,
    email: user.email,
  };

  saveSession(session);

  return { success: true, user, session };
}

export function loginUserAccount(email: string, password: string): AuthResult {
  const normalizedEmail = normalizeEmail(email);
  const normalizedPassword = password.trim();

  const user = getUsers().find(
    (candidate) => normalizeEmail(candidate.email) === normalizedEmail && candidate.password === normalizedPassword,
  );

  if (!user) {
    return { success: false, error: 'Invalid email or password' };
  }

  const session: Session = {
    userId: user.id,
    email: user.email,
  };

  saveSession(session);

  return { success: true, user, session };
}

export function logoutUserAccount(): void {
  saveSession(null);
}

export function createHabitForUser(
  userId: string,
  input: { name: string; description: string },
): HabitResult {
  const validation = validateHabitName(input.name);

  if (!validation.valid) {
    return { success: false, error: validation.error ?? 'Habit name is required' };
  }

  const habit: Habit = {
    id: createId('habit'),
    userId,
    name: validation.value,
    description: input.description.trim(),
    frequency: 'daily',
    createdAt: new Date().toISOString(),
    completions: [],
  };

  const nextHabits = [...getHabits(), habit];
  saveHabits(nextHabits);

  return { success: true, habit };
}

export function updateHabitForUser(
  userId: string,
  habitId: string,
  input: { name: string; description: string },
): HabitResult {
  const validation = validateHabitName(input.name);

  if (!validation.valid) {
    return { success: false, error: validation.error ?? 'Habit name is required' };
  }

  const habits = getHabits();
  const habitIndex = habits.findIndex((habit) => habit.id === habitId && habit.userId === userId);

  if (habitIndex === -1) {
    return { success: false, error: 'Habit not found' };
  }

  const currentHabit = habits[habitIndex];
  const updatedHabit: Habit = {
    ...currentHabit,
    name: validation.value,
    description: input.description.trim(),
  };

  const nextHabits = [...habits];
  nextHabits[habitIndex] = updatedHabit;
  saveHabits(nextHabits);

  return { success: true, habit: updatedHabit };
}

export function deleteHabitForUser(userId: string, habitId: string): boolean {
  const habits = getHabits();
  const nextHabits = habits.filter((habit) => !(habit.id === habitId && habit.userId === userId));
  const removed = nextHabits.length !== habits.length;

  if (removed) {
    saveHabits(nextHabits);
  }

  return removed;
}

export function toggleHabitCompletionForUser(
  userId: string,
  habitId: string,
  date: string,
): HabitResult {
  const habits = getHabits();
  const habitIndex = habits.findIndex((habit) => habit.id === habitId && habit.userId === userId);

  if (habitIndex === -1) {
    return { success: false, error: 'Habit not found' };
  }

  const updatedHabit = toggleHabitCompletion(habits[habitIndex], date);
  const nextHabits = [...habits];
  nextHabits[habitIndex] = updatedHabit;
  saveHabits(nextHabits);

  return { success: true, habit: updatedHabit };
}