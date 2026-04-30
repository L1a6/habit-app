import Link from 'next/link';
import LoginForm from '../../components/auth/LoginForm';

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_40%),linear-gradient(180deg,_#04111d_0%,_#071521_55%,_#02050a_100%)] px-4 py-8 text-white sm:px-6 lg:px-8">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center justify-center">
        <div className="grid w-full gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur-xl sm:p-8">
            <p className="text-xs font-medium uppercase tracking-[0.45em] text-cyan-200/70">Habit Tracker</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight">Log in</h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300">
              Resume your saved habits, manage today&apos;s streaks, and keep everything local to this device.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-xl sm:p-8">
            <LoginForm />
            <p className="mt-6 text-center text-sm text-slate-300">
              New here?{' '}
              <Link href="/signup" className="font-semibold text-cyan-200 underline-offset-4 hover:underline">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}