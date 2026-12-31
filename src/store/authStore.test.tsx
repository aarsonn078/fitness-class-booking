import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import { DEMO_ACCOUNT } from "../services/authService";
import { useAuthStore } from "./authStore";

beforeEach(() => {
  window.sessionStorage.clear();
  useAuthStore.setState({ session: null, status: "idle", error: null });
});

describe("authStore", () => {
  it("keeps the session on login and clears it on logout", async () => {
    expect(await useAuthStore.getState().login(DEMO_ACCOUNT)).toBe(true);
    expect(useAuthStore.getState().session?.user.email).toBe(
      DEMO_ACCOUNT.email,
    );
    expect(window.sessionStorage.length).toBe(1);

    useAuthStore.getState().logout();
    expect(useAuthStore.getState().session).toBeNull();
    expect(window.sessionStorage.length).toBe(0);
  });

  it("stores an error message when sign-in fails", async () => {
    expect(
      await useAuthStore
        .getState()
        .login({ email: DEMO_ACCOUNT.email, password: "nope-nope" }),
    ).toBe(false);
    expect(useAuthStore.getState().error).toMatch(/incorrect/i);
    expect(useAuthStore.getState().session).toBeNull();
  });
});

describe("ProtectedRoute", () => {
  function renderAt(path: string) {
    return render(
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/login" element={<p>Login page</p>} />
          <Route element={<ProtectedRoute />}>
            <Route path="/bookings" element={<p>Secret bookings</p>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );
  }

  it("sends visitors who are not signed in to /login", () => {
    renderAt("/bookings");
    expect(screen.getByText("Login page")).toBeInTheDocument();
    expect(screen.queryByText("Secret bookings")).not.toBeInTheDocument();
  });

  it("lets signed-in members through", async () => {
    await useAuthStore.getState().login(DEMO_ACCOUNT);
    renderAt("/bookings");
    expect(screen.getByText("Secret bookings")).toBeInTheDocument();
  });
});
