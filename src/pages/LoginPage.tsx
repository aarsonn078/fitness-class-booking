import { useState, type FormEvent } from "react";
import {
  Navigate,
  useLocation,
  useNavigate,
  type Location,
} from "react-router-dom";

import Button from "../components/ui/Button";
import FormField from "../components/ui/FormField";
import PageHeader from "../components/ui/PageHeader";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { selectIsAuthenticated, useAuthStore } from "../store/authStore";
import type { LoginCredentials } from "../types";
import { validateLogin } from "../utils/validators";

interface LoginLocationState {
  from?: Location;
}

export default function LoginPage() {
  useDocumentTitle("Sign in");

  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as LoginLocationState | null)?.from;

  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const login = useAuthStore((state) => state.login);
  const status = useAuthStore((state) => state.status);
  const authError = useAuthStore((state) => state.error);

  const [values, setValues] = useState<LoginCredentials>({
    email: "",
    password: "",
  });

  const [touched, setTouched] = useState({
    email: false,
    password: false,
  });

  const errors = validateLogin(values);
  const isValid = Object.keys(errors).length === 0;
  const submitting = status === "loading";

  const destination = from ? `${from.pathname}${from.search}` : "/bookings";

  if (isAuthenticated && !submitting) {
    return <Navigate to={destination} replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValid || submitting) return;

    const success = await login(values);

    if (success) {
      navigate(destination, { replace: true });
    }
  }

  return (
    <div className="narrow">
      <PageHeader
        title="Sign in"
        description="Sign in to book classes and manage your bookings."
      />

      <form className="form" onSubmit={handleSubmit} noValidate>
        {authError && (
          <div className="alert alert--error" role="alert">
            <p>{authError}</p>
          </div>
        )}

        <FormField
          id="login-email"
          label="Email"
          required
          error={touched.email ? errors.email : undefined}
        >
          {(a11y) => (
            <input
              {...a11y}
              type="email"
              autoComplete="username"
              value={values.email}
              onChange={(e) =>
                setValues((prev) => ({
                  ...prev,
                  email: e.target.value,
                }))
              }
              onBlur={() =>
                setTouched((prev) => ({
                  ...prev,
                  email: true,
                }))
              }
            />
          )}
        </FormField>

        <FormField
          id="login-password"
          label="Password"
          required
          error={touched.password ? errors.password : undefined}
        >
          {(a11y) => (
            <input
              {...a11y}
              type="password"
              autoComplete="current-password"
              value={values.password}
              onChange={(e) =>
                setValues((prev) => ({
                  ...prev,
                  password: e.target.value,
                }))
              }
              onBlur={() =>
                setTouched((prev) => ({
                  ...prev,
                  password: true,
                }))
              }
            />
          )}
        </FormField>

        <div className="form__actions">
          <Button type="submit" disabled={!isValid || submitting}>
            {submitting ? "Signing in…" : "Sign in"}
          </Button>
        </div>
      </form>
    </div>
  );
}