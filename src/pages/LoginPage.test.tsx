import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import { DEMO_ACCOUNT } from "../services/authService";
import { useAuthStore } from "../store/authStore";
import LoginPage from "./LoginPage";

function renderLogin() {
  return render(
    <MemoryRouter initialEntries={["/login"]}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/bookings" element={<p>Bookings page</p>} />
      </Routes>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  window.sessionStorage.clear();
  useAuthStore.setState({ session: null, status: "idle", error: null });
});

describe("LoginPage", () => {
  it("disables submit and shows field errors until the form is valid", async () => {
    renderLogin();
    const submit = screen.getByRole("button", { name: "Sign in" });
    expect(submit).toBeDisabled();

    const email = screen.getByLabelText(/email/i);
    await userEvent.type(email, "not-an-email");
    await userEvent.tab();
    expect(screen.getByText(/enter a valid email/i)).toBeInTheDocument();

    await userEvent.clear(email);
    await userEvent.type(email, DEMO_ACCOUNT.email);
    await userEvent.type(screen.getByLabelText(/password/i), "short");
    await userEvent.tab();
    expect(screen.getByText(/at least 8 characters/i)).toBeInTheDocument();
    expect(submit).toBeDisabled();
  });

  it("shows an inline error for wrong credentials", async () => {
    renderLogin();
    await userEvent.type(screen.getByLabelText(/email/i), DEMO_ACCOUNT.email);
    await userEvent.type(screen.getByLabelText(/password/i), "wrong-password");
    await userEvent.click(screen.getByRole("button", { name: "Sign in" }));
    expect(
      await screen.findByText("Incorrect email or password."),
    ).toBeInTheDocument();
  });

  it("signs in with the demo account and redirects to the bookings page", async () => {
    renderLogin();
    await userEvent.type(screen.getByLabelText(/email/i), DEMO_ACCOUNT.email);
    await userEvent.type(
      screen.getByLabelText(/password/i),
      DEMO_ACCOUNT.password,
    );
    await userEvent.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByText("Bookings page")).toBeInTheDocument();
  });
});