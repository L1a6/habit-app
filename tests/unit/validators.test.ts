import { describe, expect, test } from 'vitest';
import { validateHabitName } from '../../src/lib/validators';

describe('validateHabitName', () => {
  test('returns an error when habit name is empty', () => {
    expect(validateHabitName('   ')).toEqual({
      valid: false,
      value: '',
      error: 'Habit name is required',
    });
  });

  test('returns an error when habit name exceeds 60 characters', () => {
    expect(validateHabitName('a'.repeat(61))).toEqual({
      valid: false,
      value: 'a'.repeat(61),
      error: 'Habit name must be 60 characters or fewer',
    });
  });

  test('returns a trimmed value when habit name is valid', () => {
    expect(validateHabitName('  Journal  ')).toEqual({
      valid: true,
      value: 'Journal',
      error: null,
    });
  });
});