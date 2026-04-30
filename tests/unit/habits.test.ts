import { describe, expect, test } from 'vitest';
import { toggleHabitCompletion } from '../../src/lib/habits';
import type { Habit } from '../../src/types/habit';

const baseHabit: Habit = {
  id: 'habit-1',
  userId: 'user-1',
  name: 'Drink Water',
  description: 'Stay hydrated',
  frequency: 'daily',
  createdAt: '2026-04-29T00:00:00.000Z',
  completions: [],
};

describe('toggleHabitCompletion', () => {
  test('adds a completion date when the date is not present', () => {
    expect(toggleHabitCompletion(baseHabit, '2026-04-29')).toEqual({
      ...baseHabit,
      completions: ['2026-04-29'],
    });
  });

  test('removes a completion date when the date already exists', () => {
    expect(toggleHabitCompletion({ ...baseHabit, completions: ['2026-04-29'] }, '2026-04-29')).toEqual({
      ...baseHabit,
      completions: [],
    });
  });

  test('does not mutate the original habit object', () => {
    const originalHabit = { ...baseHabit, completions: ['2026-04-28'] };
    const nextHabit = toggleHabitCompletion(originalHabit, '2026-04-29');

    expect(originalHabit.completions).toEqual(['2026-04-28']);
    expect(nextHabit).not.toBe(originalHabit);
  });

  test('does not return duplicate completion dates', () => {
    expect(
      toggleHabitCompletion({ ...baseHabit, completions: ['2026-04-29', '2026-04-29'] }, '2026-04-28'),
    ).toEqual({
      ...baseHabit,
      completions: ['2026-04-29', '2026-04-28'],
    });
  });
});