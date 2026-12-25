import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { useBookingsStore } from "../store/bookingsStore";
import { useToastStore } from "../store/toastStore";

/** Clears the session and any member data held in memory, then returns to the home page. */
export function useLogout() {
  const logout = useAuthStore((state) => state.logout);
  const resetBookings = useBookingsStore((state) => state.reset);
  const addToast = useToastStore((state) => state.addToast);
  const navigate = useNavigate();

  return useCallback(() => {
    logout();
    resetBookings();
    addToast("You have been signed out.", "info");
    navigate("/", { replace: true });
  }, [logout, resetBookings, addToast, navigate]);
}