import { create } from "zustand";
import * as authService from "../services/authService";
import { getErrorMessage } from "../services/http";
import type { LoadStatus, LoginCredentials, Session } from "../types";

const STORAGE_KEY = "fitpulse.session";

/**
 * Loads the saved session from sessionStorage.
 */
function loadSession(): Session | null {
  try {
    const saved = window.sessionStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as Session) : null;
  } catch {
    return null;
  }
}

/**
 * Saves or removes the session.
 */
function saveSession(session: Session | null): void {
  try {
    if (session) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } else {
      window.sessionStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Storage may be unavailable.
  }
}

interface AuthState {
  session: Session | null;
  status: LoadStatus;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
  session: loadSession(),
  status: "idle",
  error: null,

  login: async (credentials) => {
    set({ status: "loading", error: null });

    try {
      const session = await authService.login(credentials);

      saveSession(session);

      set({
        session,
        status: "success",
        error: null,
      });

      return true;
    } catch (error) {
      set({
        status: "error",
        error: getErrorMessage(error),
      });

      return false;
    }
  },

  logout: () => {
    saveSession(null);

    set({
      session: null,
      status: "idle",
      error: null,
    });
  },
}));

/**
 * Checks whether a member is authenticated.
 */
export const selectIsAuthenticated = (state: AuthState): boolean =>
  state.session !== null;
