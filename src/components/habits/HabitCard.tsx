'use client';

import { getHabitSlug } from '../../lib/slug';
import type { Habit } from '../../types/habit';

type HabitCardProps = {
  habit: Habit;
  completedToday: boolean;
  streak: number;
  onDelete: () => void;
  onEdit: () => void;
  onToggleCompletion: () => void;
};

export default function HabitCard({ habit, completedToday, streak, onDelete, onEdit, onToggleCompletion }: HabitCardProps) {
  const slug = getHabitSlug(habit.name);

  return (
    <article
      data-testid={`habit-card-${slug}`}
      className={
        completedToday
          ? 'rounded-[1.75rem] border border-emerald-400/30 bg-gradient-to-br from-emerald-400/20 to-slate-950/80 p-5 shadow-2xl shadow-emerald-500/10'
          : 'rounded-[1.75rem] border border-white/10 bg-slate-950/75 p-5 shadow-2xl shadow-slate-950/40'
      }
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-slate-400">Habit</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{habit.name}</h3>
        </div>
        <span
          className={
            completedToday
              ? 'rounded-full border border-emerald-400/30 bg-emerald-400/15 px-3 py-1 text-xs font-medium text-emerald-100'
              : 'rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300'
          }
        >
          {completedToday ? 'Completed today' : 'Incomplete today'}
        </span>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-300">{habit.description || 'No description yet.'}</p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div data-testid={`habit-streak-${slug}`} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
          <span className="block text-xs uppercase tracking-[0.3em] text-slate-400">Current streak</span>
          <strong className="mt-2 block text-2xl font-semibold text-white">{streak}</strong>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
          <span className="block text-xs uppercase tracking-[0.3em] text-slate-400">Frequency</span>
          <strong className="mt-2 block text-sm font-semibold text-white">{habit.frequency}</strong>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <button
          data-testid={`habit-complete-${slug}`}
          type="button"
          onClick={onToggleCompletion}
          className={
            completedToday
              ? 'inline-flex items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 focus:outline-none focus:ring-4 focus:ring-emerald-400/25'
              : 'inline-flex items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus:outline-none focus:ring-4 focus:ring-cyan-400/25'
          }
        >
          {completedToday ? 'Unmark today' : 'Complete today'}
        </button>
        <button
          data-testid={`habit-edit-${slug}`}
          type="button"
          onClick={onEdit}
          className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/15"
        >
          Edit
        </button>
        <button
          data-testid={`habit-delete-${slug}`}
          type="button"
          onClick={onDelete}
          className="inline-flex items-center justify-center rounded-2xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm font-semibold text-rose-100 transition hover:bg-rose-400/20 focus:outline-none focus:ring-4 focus:ring-rose-400/20"
        >
          Delete
        </button>
      </div>
    </article>
  );
}