import { create } from "zustand";
import * as bookingService from "../services/bookingService";
import { getErrorMessage } from "../services/http";
import type { Booking, BookingInput, LoadStatus } from "../types";

interface BookingsState {
  bookings: Booking[];
  status: LoadStatus;
  error: string | null;

  fetchBookings: () => Promise<void>;
  addBooking: (input: BookingInput) => Promise<void>;
  editBooking: (id: number, input: BookingInput) => Promise<void>;
  removeBooking: (id: number) => Promise<void>;
  reset: () => void;
}

export const useBookingsStore = create<BookingsState>()((set, get) => ({
  bookings: [],
  status: "idle",
  error: null,

  fetchBookings: async () => {
    const { status } = get();

    if (status === "loading" || status === "success") return;

    set({ status: "loading", error: null });

    try {
      const bookings = await bookingService.getBookings();

      set({
        bookings,
        status: "success",
        error: null,
      });
    } catch (error) {
      set({
        status: "error",
        error: getErrorMessage(error),
      });
    }
  },

  addBooking: async (input) => {
    const created = await bookingService.createBooking(input);

    set((state) => ({
      bookings: [...state.bookings, created],
    }));
  },

  editBooking: async (id, input) => {
    const updated = await bookingService.updateBooking(id, input);

    set((state) => ({
      bookings: state.bookings.map((booking) =>
        booking.id === id ? updated : booking,
      ),
    }));
  },

  removeBooking: async (id) => {
    await bookingService.deleteBooking(id);

    set((state) => ({
      bookings: state.bookings.filter((booking) => booking.id !== id),
    }));
  },

  reset: () => {
    set({
      bookings: [],
      status: "idle",
      error: null,
    });
  },
}));