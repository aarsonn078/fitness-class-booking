/** A weekly fitness class, as stored in public/data/classes.json. */
export interface FitnessClass {
  id: number;
  title: string;
  category: string;
  instructor: string;
  level: string;
  durationMinutes: number;
  capacity: number;
  /** Places already taken by other members. */
  enrolled: number;
  day: string;
  startTime: string;
  location: string;
  description: string;
}

/** A booking, as stored in public/data/bookings.json. */
export interface Booking {
  id: number;
  classId: number;
  memberName: string;
  email: string;
  attendees: number;
  /** Date of the session, written as YYYY-MM-DD. */
  sessionDate: string;
  notes: string;
  createdAt?: string;
}

/** What the booking form sends: a booking without an id. */
export type BookingInput = Omit<Booking, "id">;

export interface User {
  name: string;
  email: string;
}

export interface Session {
  token: string;
  user: User;
  expiresAt: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export type LoadStatus = "idle" | "loading" | "success" | "error";
