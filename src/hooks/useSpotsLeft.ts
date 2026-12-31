import type { FitnessClass } from "../types";
import { useBookingsStore } from "../store/bookingsStore";

export function useSpotsLeft() {
  const bookings = useBookingsStore((state) => state.bookings);
  return (fitnessClass: FitnessClass, editingBookingId?: number): number => {
    const booked = bookings
      .filter((booking) => booking.classId === fitnessClass.id && booking.id !== editingBookingId)
      .reduce((total, booking) => total + booking.attendees, 0);
    return Math.max(0, fitnessClass.capacity - fitnessClass.enrolled - booked);
  };
}
