import { MAX_ATTENDEES } from "../config";
import type { LoginCredentials, Weekday } from "../types";
import { isBeforeToday, parseISODate, weekdayOf } from "./dates";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_PATTERN = /^[\p{L}][\p{L}\s'.-]*$/u;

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

export interface BookingValidationContext {
  /** Weekday the selected class runs on, if a class has been chosen. */
  classDay: Weekday | null;
  /** Places still available (excluding the booking being edited). */
  spotsLeft: number;
  today?: Date;
}

export function validateEmail(email: string): string | undefined {
  const value = email.trim();
  if (value === "") return "Email is required.";
  if (!EMAIL_PATTERN.test(value))
    return "Enter a valid email address, for example name@example.com.";
  return undefined;
}

export function validateBookingForm(
  values: BookingFormValues,
  context: BookingValidationContext,
): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (values.classId === "") {
    errors.classId = "Choose a class to book.";
  }

  const name = values.memberName.trim();
  if (name === "") {
    errors.memberName = "Your name is required.";
  } else if (name.length < 2) {
    errors.memberName = "Name must be at least 2 characters long.";
  } else if (name.length > 60) {
    errors.memberName = "Name must be 60 characters or fewer.";
  } else if (!NAME_PATTERN.test(name)) {
    errors.memberName =
      "Name can only contain letters, spaces, hyphens and apostrophes.";
  }

  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;

  const attendees = Number(values.attendees);
  if (values.attendees.trim() === "") {
    errors.attendees = "Enter the number of people attending.";
  } else if (!Number.isInteger(attendees) || attendees < 1) {
    errors.attendees = "Attendees must be a whole number of at least 1.";
  } else if (attendees > MAX_ATTENDEES) {
    errors.attendees = `You can book up to ${MAX_ATTENDEES} people at once.`;
  } else if (values.classId !== "" && attendees > context.spotsLeft) {
    errors.attendees =
      context.spotsLeft === 0
        ? "This class is full."
        : `Only ${context.spotsLeft} place${context.spotsLeft === 1 ? "" : "s"} left on this class.`;
  }

  if (values.sessionDate === "") {
    errors.sessionDate = "Choose a session date.";
  } else {
    const date = parseISODate(values.sessionDate);
    if (!date) {
      errors.sessionDate = "Enter a valid date.";
    } else if (isBeforeToday(date, context.today)) {
      errors.sessionDate = "The session date cannot be in the past.";
    } else if (context.classDay && weekdayOf(date) !== context.classDay) {
      errors.sessionDate = `This class runs on ${context.classDay}s. Pick a ${context.classDay}.`;
    }
  }

  if (values.notes.length > 200) {
    errors.notes = `Notes must be 200 characters or fewer (currently ${values.notes.length}).`;
  }

  return errors;
}

export type LoginErrors = Partial<Record<keyof LoginCredentials, string>>;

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