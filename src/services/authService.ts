import type { LoginCredentials, Session } from "../types";
import { delay } from "./http";

export const DEMO_ACCOUNT = {
  email: "demo@fitpulse.test",
  password: "fitness123",
};

export async function login(credentials: LoginCredentials): Promise<Session> {
  await delay();
  const email = credentials.email.trim().toLowerCase();
  if (email !== DEMO_ACCOUNT.email || credentials.password !== DEMO_ACCOUNT.password) {
    throw new Error("Incorrect email or password.");
  }
  const expiresAt = Date.now() + 60 * 60 * 1000;
  // Simulated JWT-shaped token for the coursework demo; not a real credential.
  const encode = (value: object) => btoa(JSON.stringify(value)).replace(/=/g, "");
  const token = `${encode({ alg: "none", typ: "JWT" })}.${encode({ sub: email, exp: Math.floor(expiresAt / 1000) })}.demo`;
  return { token, expiresAt, user: { name: "Demo Member", email: DEMO_ACCOUNT.email } };
}
