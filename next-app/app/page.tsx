'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ensureFirstVisitAuth } from '@/lib/auth';

export default function HomePage() {
  const router = useRouter();
  useEffect(() => {
    const user = ensureFirstVisitAuth();
    if (user) {
      router.replace('/dashboard');
    } else {
      router.replace('/login');
    }
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600" />
    </div>
  );
}
