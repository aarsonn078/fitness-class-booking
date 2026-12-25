import { useCallback } from "react";
import { useBookingsStore } from "../store/bookingsStore";
import type { FitnessClass } from "../types";
import { getSpotsLeft } from "../utils/capacity";

/** Returns a function that calculates places left, taking the member's bookings into account. */
export function useSpotsLeft() {
  const bookings = useBookingsStore((state) => state.items);
  return useCallback(
    (fitnessClass: FitnessClass, excludeBookingId?: number) =>
      getSpotsLeft(fitnessClass, bookings, excludeBookingId),
    [bookings],
  );
}