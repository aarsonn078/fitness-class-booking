import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { useBookingsStore } from "../store/bookingsStore";
import { useToastStore } from "../store/toastStore";

const CHECK_INTERVAL_MS = 15_000;

/** Token-expiry handling: periodically signs the member out once the token has expired. */
export function useSessionExpiry(): void {
  const expireIfNeeded = useAuthStore((state) => state.expireIfNeeded);
  const resetBookings = useBookingsStore((state) => state.reset);
  const addToast = useToastStore((state) => state.addToast);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      if (expireIfNeeded()) {
        resetBookings();
        addToast("Your session has expired. Please sign in again.", "info");
        navigate("/login", { replace: true });
      }
    }, CHECK_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [expireIfNeeded, resetBookings, addToast, navigate]);
}