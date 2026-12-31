import { DATA_URLS } from "../config";
import type { Booking, BookingInput, FitnessClass } from "../types";
import { delay, fetchJson } from "./http";

let bookings: Booking[] | null = null;
let classes: FitnessClass[] | null = null;

async function loadBookings(): Promise<Booking[]> {
  if (bookings === null) bookings = await fetchJson<Booking[]>(DATA_URLS.bookings);
  return bookings;
}
async function loadClasses(): Promise<FitnessClass[]> {
  if (classes === null) classes = await fetchJson<FitnessClass[]>(DATA_URLS.classes);
  return classes;
}

export async function getBookings(): Promise<Booking[]> {
  const list = await loadBookings();
  await delay();
  return [...list];
}

export async function createBooking(input: BookingInput): Promise<Booking> {
  const [list, classList] = await Promise.all([loadBookings(), loadClasses()]);
  await delay();
  const fitnessClass = classList.find((item) => item.id === input.classId);
  if (!fitnessClass) throw new Error("That class could not be found.");
  const alreadyBooked = list.filter((item) => item.classId === input.classId).reduce((sum, item) => sum + item.attendees, 0);
  if (fitnessClass.enrolled + alreadyBooked + input.attendees > fitnessClass.capacity) {
    throw new Error("This class is full or does not have enough places left.");
  }
  const id = list.reduce((highest, booking) => Math.max(highest, booking.id), 0) + 1;
  const booking: Booking = { ...input, id, createdAt: new Date().toISOString() };
  list.push(booking);
  return booking;
}

export async function updateBooking(id: number, input: BookingInput): Promise<Booking> {
  const [list, classList] = await Promise.all([loadBookings(), loadClasses()]);
  await delay();
  const index = list.findIndex((booking) => booking.id === id);
  if (index === -1) throw new Error("That booking could not be found.");
  const fitnessClass = classList.find((item) => item.id === input.classId);
  if (!fitnessClass) throw new Error("That class could not be found.");
  const alreadyBooked = list.filter((item) => item.classId === input.classId && item.id !== id).reduce((sum, item) => sum + item.attendees, 0);
  if (fitnessClass.enrolled + alreadyBooked + input.attendees > fitnessClass.capacity) {
    throw new Error("This class is full or does not have enough places left.");
  }
  const updated: Booking = { ...input, id, createdAt: list[index].createdAt };
  list[index] = updated;
  return updated;
}

export async function deleteBooking(id: number): Promise<void> {
  const list = await loadBookings();
  await delay();
  const index = list.findIndex((booking) => booking.id === id);
  if (index === -1) throw new Error("That booking has already been removed.");
  list.splice(index, 1);
}

export function resetBookingDatabase(): void {
  bookings = null;
  classes = null;
}
export function resetBookingService(): void { resetBookingDatabase(); }
