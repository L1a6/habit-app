'use client';

import React from 'react';

export default function SplashScreen() {
  return (
    <div
      data-testid="splash-screen"
      className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.2),_transparent_45%),linear-gradient(180deg,_#04111d_0%,_#081826_60%,_#02050a_100%)] px-6 text-white"
    >
      <div className="w-full max-w-sm rounded-[2rem] border border-white/12 bg-white/8 p-10 text-center shadow-[0_30px_90px_rgba(1,6,20,0.5)] backdrop-blur-xl">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-emerald-400 to-teal-500 text-lg font-semibold text-slate-950 shadow-lg shadow-cyan-500/20">
          HT
        </div>
        <p className="text-xs font-medium uppercase tracking-[0.45em] text-cyan-200/70">Habit Tracker</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">Habit Tracker</h1>
        <p className="mt-3 text-sm leading-6 text-slate-300">Loading your routine and syncing your habits.</p>
      </div>
    </div>
  );
}
