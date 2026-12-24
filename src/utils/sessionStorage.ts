import { SESSION_STORAGE_KEY } from "../config";
import type { AuthSession } from "../types";

/**
 * The simulated token is kept in sessionStorage (cleared when the tab closes).
 * Any script running on the page can read it, so a real app would prefer an
 * HttpOnly cookie set by the server. See the README for the full discussion.
 * Every access is wrapped in try/catch because storage can be unavailable.
 */
export function readStoredSession(): AuthSession | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isAuthSession(parsed) || parsed.expiresAt <= Date.now()) {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function writeStoredSession(session: AuthSession): void {
  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Storage unavailable: the user stays signed in for this page view only.
  }
}

export function clearStoredSession(): void {
  try {
    window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // Nothing to clear.
  }
}

function isAuthSession(value: unknown): value is AuthSession {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Partial<AuthSession>;
  return (
    typeof candidate.token === "string" &&
    typeof candidate.expiresAt === "number" &&
    typeof candidate.user === "object" &&
    candidate.user !== null &&
    typeof candidate.user.email === "string"
  );
}