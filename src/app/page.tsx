'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import SplashScreen from '../components/shared/SplashScreen';
import { getCurrentUser } from '../lib/storage';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      router.replace(getCurrentUser() ? '/dashboard' : '/login');
    }, 1000);

    return () => window.clearTimeout(timeoutId);
  }, [router]);

  return <SplashScreen />;
}
