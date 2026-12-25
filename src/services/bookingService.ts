import { DATA_URLS } from "../config";
import type { Booking, BookingInput } from "../types";
import { getSpotsLeft } from "../utils/capacity";
import { fetchClassData } from "./classService";
import { ApiError, delay, fetchJson } from "./http";

/**
 * The JSON file is read-only (static hosting), so the first load copies it into
 * this in-memory "database". Create, update and delete operate on that copy and
 * resolve after a short delay, exactly like calls to a real REST API.
 * Data resets when the page is refreshed.
 */
let database: Booking[] | null = null;
let nextId = 1;

async function ensureDatabase(): Promise<Booking[]> {
  if (database === null) {
    const seed = await fetchJson<Booking[]>(DATA_URLS.bookings);
    database = seed.map((booking) => ({ ...booking }));
    nextId = database.reduce((max, b) => Math.max(max, b.id), 0) + 1;
  }
  return database;
}

/** Server-side style capacity check. */
async function assertCapacity(
  input: BookingInput,
  ignoreBookingId?: number,
): Promise<void> {
  const [classes, bookings] = await Promise.all([
    fetchClassData(),
    ensureDatabase(),
  ]);
  const fitnessClass = classes.find((c) => c.id === input.classId);
  if (!fitnessClass) {
    throw new ApiError("That class no longer exists.", 404);
  }
  const spotsLeft = getSpotsLeft(fitnessClass, bookings, ignoreBookingId);
  if (input.attendees > spotsLeft) {
    throw new ApiError(
      spotsLeft === 0
        ? `Sorry, ${fitnessClass.title} is now full.`
        : `Only ${spotsLeft} place${spotsLeft === 1 ? "" : "s"} left on ${fitnessClass.title}.`,
      409,
    );
  }
}

export async function getBookings(): Promise<Booking[]> {
  const bookings = await ensureDatabase();
  await delay();
  return bookings.map((b) => ({ ...b }));
}

export async function createBooking(input: BookingInput): Promise<Booking> {
  await assertCapacity(input);
  await delay();
  const bookings = await ensureDatabase();
  const booking: Booking = {
    ...input,
    id: nextId++,
    createdAt: new Date().toISOString(),
  };
  bookings.push(booking);
  return { ...booking };
}

export async function updateBooking(
  id: number,
  input: BookingInput,
): Promise<Booking> {
  const bookings = await ensureDatabase();
  const index = bookings.findIndex((b) => b.id === id);
  if (index === -1) throw new ApiError("That booking could not be found.", 404);

  await assertCapacity(input, id);
  await delay();
  const updated: Booking = { ...bookings[index], ...input };
  bookings[index] = updated;
  return { ...updated };
}

export async function deleteBooking(id: number): Promise<void> {
  const bookings = await ensureDatabase();
  await delay();
  const index = bookings.findIndex((b) => b.id === id);
  if (index === -1)
    throw new ApiError("That booking has already been removed.", 404);
  bookings.splice(index, 1);
}

/** Test helper: forget the in-memory database so each test starts fresh. */
export function resetBookingDatabase(): void {
  database = null;
  nextId = 1;
}