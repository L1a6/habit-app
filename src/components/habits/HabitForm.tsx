'use client';

import { useEffect, useState } from 'react';
import { validateHabitName } from '../../lib/validators';

export type HabitFormValues = {
  name: string;
  description: string;
  frequency: 'daily';
};

type HabitFormProps = {
  initialValues?: {
    name: string;
    description: string;
  };
  mode: 'create' | 'edit';
  onCancel?: () => void;
  onSubmit: (values: HabitFormValues) => void;
};

export default function HabitForm({ initialValues, mode, onCancel, onSubmit }: HabitFormProps) {
  const [name, setName] = useState(initialValues?.name ?? '');
  const [description, setDescription] = useState(initialValues?.description ?? '');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setName(initialValues?.name ?? '');
    setDescription(initialValues?.description ?? '');
    setError(null);
  }, [initialValues]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateHabitName(name);

    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    onSubmit({
      name: validation.value,
      description: description.trim(),
      frequency: 'daily',
    });
  };

  return (
    <form
      data-testid="habit-form"
      onSubmit={handleSubmit}
      className="space-y-5 rounded-[1.75rem] border border-white/10 bg-slate-950/75 p-5 shadow-2xl shadow-slate-950/40 backdrop-blur-xl"
    >
      <div className="space-y-2">
        <label htmlFor="habit-name-input" className="text-sm font-medium text-slate-200">
          Habit name
        </label>
        <input
          id="habit-name-input"
          data-testid="habit-name-input"
          type="text"
          maxLength={60}
          className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Drink Water"
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="habit-description-input" className="text-sm font-medium text-slate-200">
          Description
        </label>
        <textarea
          id="habit-description-input"
          data-testid="habit-description-input"
          rows={4}
          className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Optional note about the habit"
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="habit-frequency-select" className="text-sm font-medium text-slate-200">
          Frequency
        </label>
        <select
          id="habit-frequency-select"
          data-testid="habit-frequency-select"
          value="daily"
          onChange={() => undefined}
          className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20"
        >
          <option value="daily">Daily</option>
        </select>
      </div>
      {error ? (
        <p role="alert" className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
          {error}
        </p>
      ) : null}
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          data-testid="habit-save-button"
          type="submit"
          className="inline-flex flex-1 items-center justify-center rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus:outline-none focus:ring-4 focus:ring-cyan-400/25"
        >
          {mode === 'edit' ? 'Update habit' : 'Save habit'}
        </button>
        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex flex-1 items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/15"
          >
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}