import type { Booking, FitnessClass } from "../types";

/**
 * Places left on a class: capacity, minus members already enrolled,
 * minus the attendees held by the signed-in member's own bookings.
 * `excludeBookingId` lets an edit form ignore the booking being edited.
 */
export function getSpotsLeft(
  fitnessClass: FitnessClass,
  bookings: readonly Booking[],
  excludeBookingId?: number,
): number {
  const reserved = bookings
    .filter((b) => b.classId === fitnessClass.id && b.id !== excludeBookingId)
    .reduce((total, b) => total + b.attendees, 0);
  return Math.max(0, fitnessClass.capacity - fitnessClass.enrolled - reserved);
}