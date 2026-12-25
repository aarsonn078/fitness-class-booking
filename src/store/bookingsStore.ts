import { create } from "zustand";
import * as bookingService from "../services/bookingService";
import { getErrorMessage } from "../services/http";
import type { Booking, BookingInput, LoadStatus } from "../types";

interface BookingsState {
  items: Booking[];
  status: LoadStatus;
  error: string | null;
  fetchBookings: (force?: boolean) => Promise<void>;
  /** Mutations rethrow on failure so the calling form or dialog can show the error inline. */
  addBooking: (input: BookingInput) => Promise<Booking>;
  editBooking: (id: number, input: BookingInput) => Promise<Booking>;
  removeBooking: (id: number) => Promise<void>;
  reset: () => void;
}

export const useBookingsStore = create<BookingsState>()((set, get) => ({
  items: [],
  status: "idle",
  error: null,

  fetchBookings: async (force = false) => {
    const { status } = get();
    if (status === "loading" || (status === "success" && !force)) return;
    set({ status: "loading", error: null });
    try {
      const items = await bookingService.getBookings();
      set({ items, status: "success" });
    } catch (error) {
      set({ status: "error", error: getErrorMessage(error) });
    }
  },

  addBooking: async (input) => {
    const created = await bookingService.createBooking(input);
    set((state) => ({ items: [...state.items, created] }));
    return created;
  },

  editBooking: async (id, input) => {
    const updated = await bookingService.updateBooking(id, input);
    set((state) => ({
      items: state.items.map((b) => (b.id === id ? updated : b)),
    }));
    return updated;
  },

  removeBooking: async (id) => {
    await bookingService.deleteBooking(id);
    set((state) => ({ items: state.items.filter((b) => b.id !== id) }));
  },

  reset: () => set({ items: [], status: "idle", error: null }),
}));