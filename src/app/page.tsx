'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import SplashScreen from '../components/shared/SplashScreen';
import { getSession } from '../lib/auth';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const session = getSession();
      router.replace(session ? '/dashboard' : '/login');
    }, 1000);

    return () => window.clearTimeout(timeoutId);
  }, [router]);

  return <SplashScreen />;
}
