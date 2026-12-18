export type ClassCategory =
  | "Yoga"
  | "HIIT"
  | "Strength"
  | "Cardio"
  | "Pilates"
  | "Spin"
  | "Boxing"
  | "Dance";

export type ClassLevel = "Beginner" | "Intermediate" | "Advanced";

export type Weekday =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

/** A weekly fitness class, as stored in public/data/classes.json. */
export interface FitnessClass {
  id: number;
  title: string;
  category: ClassCategory;
  instructor: string;
  level: ClassLevel;
  durationMinutes: number;
  capacity: number;
  /** Places already taken by other members (not including the signed-in member's bookings). */
  enrolled: number;
  day: Weekday;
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
  /** ISO date (YYYY-MM-DD) of the session being booked. */
  sessionDate: string;
  notes: string;
  createdAt: string;
}

/** The data a member supplies when creating or updating a booking. */
export type BookingInput = Omit<Booking, "id" | "createdAt">;

export interface AuthUser {
  id: number;
  name: string;
  email: string;
}

export interface AuthSession {
  token: string;
  user: AuthUser;
  /** Epoch milliseconds after which the token is no longer valid. */
  expiresAt: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export type LoadStatus = "idle" | "loading" | "success" | "error";

export type ToastKind = "success" | "error" | "info";

export interface Toast {
  id: number;
  kind: ToastKind;
  message: string;
}
