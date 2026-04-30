'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signup } from '../../lib/auth';

export default function SignupForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail) {
      setError('Email is required');
      return;
    }

    if (!trimmedPassword) {
      setError('Password is required');
      return;
    }

    const result = signup(trimmedEmail, trimmedPassword);

    if (!result.success) {
      setError(result.error ?? 'User already exists');
      return;
    }

    router.replace('/dashboard');
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="auth-signup-email" className="text-sm font-medium text-slate-200">
          Email
        </label>
        <input
          id="auth-signup-email"
          data-testid="auth-signup-email"
          type="email"
          autoComplete="email"
          className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/20"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="auth-signup-password" className="text-sm font-medium text-slate-200">
          Password
        </label>
        <input
          id="auth-signup-password"
          data-testid="auth-signup-password"
          type="password"
          autoComplete="new-password"
          className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/20"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>
      {error ? (
        <p role="alert" className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
          {error}
        </p>
      ) : null}
      <button
        data-testid="auth-signup-submit"
        type="submit"
        className="inline-flex w-full items-center justify-center rounded-2xl bg-emerald-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 focus:outline-none focus:ring-4 focus:ring-emerald-400/25"
      >
        Create account
      </button>
    </form>
  );
}