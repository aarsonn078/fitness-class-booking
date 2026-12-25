import { useEffect } from "react";
import { useBookingsStore } from "../store/bookingsStore";

export function useBookings() {
  const bookings = useBookingsStore((state) => state.items);
  const status = useBookingsStore((state) => state.status);
  const error = useBookingsStore((state) => state.error);
  const fetchBookings = useBookingsStore((state) => state.fetchBookings);

  useEffect(() => {
    void fetchBookings();
  }, [fetchBookings]);

  return { bookings, status, error, reload: () => fetchBookings(true) };
}