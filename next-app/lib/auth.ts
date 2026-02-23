/**
 * Client-side auth helpers for simulated login
 * Uses same credentials as Flask app: test@example.com / password123
 */

const AUTH_KEY = 'file-manager-auth';
const LOGGED_OUT_KEY = 'file-manager-logged-out';

export interface AuthUser {
  email: string;
  name: string;
}

const TEST_USER: AuthUser = {
  email: 'test@example.com',
  name: 'Test User',
};

export function validateCredentials(email: string, password: string): AuthUser | null {
  if (email === 'test@example.com' && password === 'password123') {
    return TEST_USER;
  }
  return null;
}

export function setAuth(user: AuthUser): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    sessionStorage.removeItem(LOGGED_OUT_KEY);
  }
}

/** Auto-login with test user on first visit. Only requires login after explicit logout in same session. */
export function ensureFirstVisitAuth(): AuthUser | null {
  if (typeof window === 'undefined') return null;
  const auth = getAuth();
  if (auth) return auth;
  if (sessionStorage.getItem(LOGGED_OUT_KEY)) return null;
  setAuth(TEST_USER);
  return TEST_USER;
}

export function getAuth(): AuthUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const data = localStorage.getItem(AUTH_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function clearAuth(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(AUTH_KEY);
    sessionStorage.setItem(LOGGED_OUT_KEY, 'true');
  }
}
