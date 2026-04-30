import type { Metadata } from 'next';
import './globals.css';
import ServiceWorkerRegister from '../components/shared/ServiceWorkerRegister';

export const metadata: Metadata = {
  title: 'Habit Tracker',
  description: 'A mobile-first habit tracker progressive web app.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <meta name="theme-color" content="#071521" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-full bg-slate-950 text-white">
        <ServiceWorkerRegister />
        {children}
      </body>
    </html>
  );
}
