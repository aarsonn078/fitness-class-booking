import type { Booking, FitnessClass } from "../types";

export const sampleClass: FitnessClass = {
  id: 1,
  title: "Sunrise Vinyasa Yoga",
  category: "Yoga",
  instructor: "Maya Patel",
  level: "Beginner",
  durationMinutes: 60,
  capacity: 20,
  enrolled: 14,
  day: "Monday",
  startTime: "07:00",
  location: "Studio A",
  description: "A flowing sequence.",
};

export const fullClass: FitnessClass = {
  ...sampleClass,
  id: 2,
  title: "Core Pilates",
  capacity: 10,
  enrolled: 10,
};

export const sampleBooking: Booking = {
  id: 1,
  classId: 1,
  memberName: "Demo Member",
  email: "demo@fitpulse.test",
  attendees: 2,
  sessionDate: "2027-01-11",
  notes: "",
  createdAt: "2026-12-01T09:00:00.000Z",
};

/** Builds a minimal fetch Response for mocking. */
export function jsonResponse(body: unknown, ok = true, status = 200): Response {
  return { ok, status, json: () => Promise.resolve(body) } as Response;
}