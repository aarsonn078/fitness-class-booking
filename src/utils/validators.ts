import { MAX_ATTENDEES } from "../config";
import type { LoginCredentials } from "../types";
import { getToday } from "./dates";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface BookingFormValues {
  classId: string;
  memberName: string;
  email: string;
  attendees: string;
  sessionDate: string;
  notes: string;
}

export type BookingFormErrors = Partial<
  Record<keyof BookingFormValues, string>
>;
export type LoginErrors = Partial<Record<keyof LoginCredentials, string>>;

export function validateEmail(email: string): string | undefined {
  const value = email.trim();
  if (value === "") return "Email is required.";
  if (!EMAIL_PATTERN.test(value))
    return "Enter a valid email address, for example name@example.com.";
  return undefined;
}

/** Returns one message per invalid field. An empty object means the form is valid. */
export function validateBookingForm(
  values: BookingFormValues,
  options: { classDay: string | null; spotsLeft: number },
  today: string = getToday(),
): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (!values.classId) errors.classId = "Choose a class.";

  const name = values.memberName.trim();
  if (name === "") {
    errors.memberName = "Your name is required.";
  } else if (name.length < 2) {
    errors.memberName = "Name must be at least 2 characters long.";
  }

  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;

  const attendees = Number(values.attendees);
  if (!Number.isInteger(attendees) || attendees < 1) {
    errors.attendees = "Enter a whole number of at least 1.";
  } else if (attendees > MAX_ATTENDEES) {
    errors.attendees = `You can book up to ${MAX_ATTENDEES} people at once.`;
  } else if (attendees > options.spotsLeft) {
    errors.attendees =
      options.spotsLeft === 0
        ? "This class is full."
        : `Only ${options.spotsLeft} places left on this class.`;
  }

  // ISO dates (YYYY-MM-DD) can be compared as plain strings.
  if (values.sessionDate === "") {
    errors.sessionDate = "Choose a session date.";
  } else if (values.sessionDate < today) {
    errors.sessionDate = "The session date cannot be in the past.";
  }

  if (options.classDay && values.sessionDate) {
    const selected = new Date(`${values.sessionDate}T00:00:00`).getDay();
    const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    if (weekdays[selected] !== options.classDay) errors.sessionDate = `This class runs on ${options.classDay}s.`;
  }

  if (values.notes.length > 200) {
    errors.notes = "Notes must be 200 characters or fewer.";
  }

  return errors;
}

export function validateLogin(values: LoginCredentials): LoginErrors {
  const errors: LoginErrors = {};

  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;

  if (values.password === "") {
    errors.password = "Password is required.";
  } else if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters long.";
  }

  return errors;
}