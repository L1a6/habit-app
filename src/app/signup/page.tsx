import Link from 'next/link';
import SignupForm from '../../components/auth/SignupForm';

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(52,211,153,0.18),_transparent_40%),linear-gradient(180deg,_#04111d_0%,_#071521_55%,_#02050a_100%)] px-4 py-8 text-white sm:px-6 lg:px-8">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center justify-center">
        <div className="grid w-full gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur-xl sm:p-8">
            <p className="text-xs font-medium uppercase tracking-[0.45em] text-emerald-200/70">Habit Tracker</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight">Create account</h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300">
              Save a new account locally, then start tracking habits and streaks right away.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-xl sm:p-8">
            <SignupForm />
            <p className="mt-6 text-center text-sm text-slate-300">
              Already have an account?{' '}
              <Link href="/login" className="font-semibold text-emerald-200 underline-offset-4 hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}