'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Session } from '../../types/auth';
import type { Habit } from '../../types/habit';
import { calculateCurrentStreak } from '../../lib/streaks';
import {
  createHabitForUser,
  deleteHabitForUser,
  getCurrentUser,
  getSession,
  getTodayIsoDate,
  getUserHabits,
  logoutUserAccount,
  toggleHabitCompletionForUser,
  updateHabitForUser,
} from '../../lib/storage';
import HabitCard from '../habits/HabitCard';
import HabitForm, { type HabitFormValues } from '../habits/HabitForm';
import SplashScreen from '../shared/SplashScreen';

export default function DashboardClient() {
  const router = useRouter();
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [deleteCandidate, setDeleteCandidate] = useState<Habit | null>(null);

  useEffect(() => {
    const currentSession = getSession();
    const currentUser = getCurrentUser();

    if (!currentSession || !currentUser) {
      router.replace('/login');
      return;
    }

    setSession(currentSession);
    setHabits(getUserHabits(currentUser.id));
  }, [router]);

  const currentDate = getTodayIsoDate();

  const visibleHabits = useMemo(() => {
    if (!session) {
      return [];
    }

    return habits.filter((habit) => habit.userId === session.userId);
  }, [habits, session]);

  if (session === undefined) {
    return <SplashScreen />;
  }

  if (!session) {
    return <SplashScreen />;
  }

  const handleLogout = () => {
    logoutUserAccount();
    router.replace('/login');
  };

  const handleFormSubmit = (values: HabitFormValues) => {
    if (editingHabit) {
      const result = updateHabitForUser(session.userId, editingHabit.id, {
        name: values.name,
        description: values.description,
      });

      if (!result.success) {
        return;
      }

      setHabits((currentHabits) =>
        currentHabits.map((habit) => (habit.id === result.habit.id ? result.habit : habit)),
      );
      setEditingHabit(null);
      setIsFormOpen(false);
      return;
    }

    const result = createHabitForUser(session.userId, {
      name: values.name,
      description: values.description,
    });

    if (!result.success) {
      return;
    }

    setHabits((currentHabits) => [...currentHabits, result.habit]);
    setIsFormOpen(false);
  };

  const handleHabitToggle = (habit: Habit) => {
    const result = toggleHabitCompletionForUser(session.userId, habit.id, currentDate);

    if (!result.success) {
      return;
    }

    setHabits((currentHabits) =>
      currentHabits.map((item) => (item.id === result.habit.id ? result.habit : item)),
    );
  };

  const handleDeleteConfirm = () => {
    if (!deleteCandidate) {
      return;
    }

    deleteHabitForUser(session.userId, deleteCandidate.id);
    setHabits((currentHabits) => currentHabits.filter((habit) => habit.id !== deleteCandidate.id));
    setDeleteCandidate(null);

    if (editingHabit?.id === deleteCandidate.id) {
      setEditingHabit(null);
      setIsFormOpen(false);
    }
  };

  return (
    <main
      data-testid="dashboard-page"
      className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.15),transparent_35%),linear-gradient(180deg,#06111b_0%,#071521_44%,#02050a_100%)] px-4 py-5 text-white sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="rounded-4xl border border-white/10 bg-slate-950/75 p-5 shadow-2xl shadow-slate-950/40 backdrop-blur-xl sm:p-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.45em] text-cyan-200/70">Habit Tracker</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Dashboard</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                Track today&apos;s routines, update streaks instantly, and keep everything stored locally on this device.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                Logged in as <span className="font-semibold text-white">{session.email}</span>
              </div>
              <button
                data-testid="auth-logout-button"
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/15"
              >
                Log out
              </button>
            </div>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-4 rounded-4xl border border-white/10 bg-slate-950/75 p-5 shadow-2xl shadow-slate-950/40 backdrop-blur-xl sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Your habits</h2>
                <p className="mt-2 text-sm text-slate-300">Only the habits saved under your account are shown here.</p>
              </div>
              <button
                data-testid="create-habit-button"
                type="button"
                onClick={() => {
                  setEditingHabit(null);
                  setIsFormOpen(true);
                }}
                className="inline-flex items-center justify-center rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus:outline-none focus:ring-4 focus:ring-cyan-400/25"
              >
                Create habit
              </button>
            </div>

            {isFormOpen ? (
              <HabitForm
                mode={editingHabit ? 'edit' : 'create'}
                initialValues={editingHabit ? { name: editingHabit.name, description: editingHabit.description } : undefined}
                onCancel={() => {
                  setIsFormOpen(false);
                  setEditingHabit(null);
                }}
                onSubmit={handleFormSubmit}
              />
            ) : null}

            {visibleHabits.length === 0 ? (
              <div data-testid="empty-state" className="rounded-[1.75rem] border border-dashed border-white/15 bg-white/3 p-8 text-center text-slate-300">
                <p className="text-lg font-semibold text-white">No habits yet</p>
                <p className="mt-3 text-sm leading-6">Create your first habit to start tracking streaks and daily consistency.</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {visibleHabits.map((habit) => {
                  const completedToday = habit.completions.includes(currentDate);
                  const streak = calculateCurrentStreak(habit.completions, currentDate);

                  return (
                    <HabitCard
                      key={habit.id}
                      habit={habit}
                      completedToday={completedToday}
                      streak={streak}
                      onToggleCompletion={() => handleHabitToggle(habit)}
                      onEdit={() => {
                        setEditingHabit(habit);
                        setIsFormOpen(true);
                      }}
                      onDelete={() => setDeleteCandidate(habit)}
                    />
                  );
                })}
              </div>
            )}
          </div>

          <aside className="space-y-4 rounded-4xl border border-white/10 bg-slate-950/75 p-5 shadow-2xl shadow-slate-950/40 backdrop-blur-xl sm:p-6">
            <div>
              <h2 className="text-xl font-semibold text-white">Product notes</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                This build stores users, sessions, and habits in localStorage and registers a service worker so the shell can remain available offline after the first load.
              </p>
            </div>

            <div className="grid gap-3 rounded-3xl border border-white/10 bg-white/3 p-4 text-sm text-slate-200">
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-400">Session key</span>
                <span className="font-mono text-xs">habit-tracker-session</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-400">Users key</span>
                <span className="font-mono text-xs">habit-tracker-users</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-400">Habits key</span>
                <span className="font-mono text-xs">habit-tracker-habits</span>
              </div>
            </div>
          </aside>
        </section>
      </div>

      {deleteCandidate ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-4xl border border-white/10 bg-slate-950 p-6 shadow-2xl shadow-black/50">
            <h2 className="text-xl font-semibold text-white">Delete habit?</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              This will permanently remove <span className="font-semibold text-white">{deleteCandidate.name}</span> from the current user&apos;s list.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                data-testid="confirm-delete-button"
                type="button"
                onClick={handleDeleteConfirm}
                className="inline-flex flex-1 items-center justify-center rounded-2xl bg-rose-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-rose-300 focus:outline-none focus:ring-4 focus:ring-rose-400/25"
              >
                Confirm delete
              </button>
              <button
                type="button"
                onClick={() => setDeleteCandidate(null)}
                className="inline-flex flex-1 items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/15"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}