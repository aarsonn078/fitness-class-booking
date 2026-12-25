import { create } from "zustand";
import * as authService from "../services/authService";
import { getErrorMessage } from "../services/http";
import type { AuthSession, LoadStatus, LoginCredentials } from "../types";
import {
  clearStoredSession,
  readStoredSession,
  writeStoredSession,
} from "../utils/sessionStorage";

interface AuthState {
  session: AuthSession | null;
  status: LoadStatus;
  error: string | null;
  /** Resolves true when the member is signed in. */
  login: (credentials: LoginCredentials) => Promise<boolean>;
  logout: () => void;
  /** Signs out if the token has expired. Returns true when that happened. */
  expireIfNeeded: () => boolean;
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  session: readStoredSession(),
  status: "idle",
  error: null,

  login: async (credentials) => {
    set({ status: "loading", error: null });
    try {
      const session = await authService.login(credentials);
      writeStoredSession(session);
      set({ session, status: "success" });
      return true;
    } catch (error) {
      set({ status: "error", error: getErrorMessage(error), session: null });
      return false;
    }
  },

  logout: () => {
    clearStoredSession();
    set({ session: null, status: "idle", error: null });
  },

  expireIfNeeded: () => {
    const { session } = get();
    if (session && session.expiresAt <= Date.now()) {
      get().logout();
      return true;
    }
    return false;
  },
}));

export const selectIsAuthenticated = (state: AuthState): boolean =>
  state.session !== null;