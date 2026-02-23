'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { FileItem } from '@/lib/types';
import { ensureFirstVisitAuth, clearAuth } from '@/lib/auth';

export default function DashboardPage() {
  const router = useRouter();
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<{ email: string; name: string } | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const auth = ensureFirstVisitAuth();
    if (!auth) {
      router.replace('/login');
      return;
    }
    setUser(auth);
    setAuthChecked(true);
  }, [router]);

  useEffect(() => {
    if (!authChecked) return;
    const fetchFiles = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch('/api/files');
        if (!res.ok) throw new Error('Failed to fetch files');
        const data: FileItem[] = await res.json();
        setFiles(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchFiles();
  }, [authChecked]);

  const handleLogout = () => {
    clearAuth();
    router.replace('/login');
    router.refresh();
  };

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Link href="/dashboard" className="text-xl font-bold text-slate-800">
            File Manager
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-600">{user?.name}</span>
            <button
              onClick={handleLogout}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
          <p className="mt-1 text-slate-600">
            Welcome back, <strong>{user?.name}</strong>. Here are your files.
          </p>
        </div>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-slate-800">
            Your Files ({loading ? '...' : files.length})
          </h2>

          {loading && (
            <div
              className="flex flex-col items-center justify-center py-16"
              role="status"
              aria-label="Loading files"
            >
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600" />
              <p className="mt-3 text-sm text-slate-500">Loading files...</p>
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
              {error}
            </div>
          )}

          {!loading && !error && files.length === 0 && (
            <p className="py-12 text-center text-slate-500">
              No files found.
            </p>
          )}

          {!loading && !error && files.length > 0 && (
            <ul className="space-y-3">
              {files.map((file) => (
                <li
                  key={file.id}
                  className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/50 px-5 py-4 transition-colors hover:border-slate-200 hover:bg-slate-50"
                >
                  <div>
                    <p className="font-medium text-slate-800">{file.name}</p>
                    <p className="mt-0.5 text-sm text-slate-500">
                      {file.size} • Uploaded {file.date}
                      {file.user_name && ` • ${file.user_name}`}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
