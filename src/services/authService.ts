import { TOKEN_LIFETIME_MS } from "../config";
import type { AuthSession, AuthUser, LoginCredentials } from "../types";
import { ApiError, delay } from "./http";

/**
 * SIMULATED authentication. There is no server, so a demo account is checked
 * in the browser. Real credentials must never be handled like this: anything
 * shipped in client-side code can be read by every visitor.
 */
export const DEMO_ACCOUNT = {
  email: "demo@fitpulse.test",
  password: "fitness123",
} as const;

const DEMO_USER: AuthUser = {
  id: 1,
  name: "Demo Member",
  email: DEMO_ACCOUNT.email,
};

/** Builds an unsigned, JWT-shaped string. It proves nothing and is for demonstration only. */
function createSimulatedToken(user: AuthUser, expiresAt: number): string {
  const header = btoa(JSON.stringify({ alg: "none", typ: "SIMULATED" }));
  const payload = btoa(
    JSON.stringify({ sub: user.id, email: user.email, exp: expiresAt }),
  );
  return `${header}.${payload}.unsigned`;
}

export async function login(
  credentials: LoginCredentials,
): Promise<AuthSession> {
  await delay();
  const email = credentials.email.trim().toLowerCase();
  if (
    email !== DEMO_ACCOUNT.email ||
    credentials.password !== DEMO_ACCOUNT.password
  ) {
    throw new ApiError("Incorrect email or password.", 401);
  }
  const expiresAt = Date.now() + TOKEN_LIFETIME_MS;
  return {
    token: createSimulatedToken(DEMO_USER, expiresAt),
    user: DEMO_USER,
    expiresAt,
  };
}