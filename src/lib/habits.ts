import type { Habit } from '../types/habit';

export function toggleHabitCompletion(habit: Habit, date: string): Habit {
  const completions = Array.from(new Set(habit.completions));
  const nextCompletions = completions.includes(date)
    ? completions.filter((completion) => completion !== date)
    : [...completions, date];

  return {
    ...habit,
    completions: Array.from(new Set(nextCompletions)),
  };
}
