import { create } from "zustand";
import type { Toast, ToastKind } from "../types";

const TOAST_DURATION_MS = 5000;
let nextToastId = 1;

interface ToastState {
  toasts: Toast[];
  addToast: (message: string, kind?: ToastKind) => void;
  dismissToast: (id: number) => void;
}

/** Global state: any page can raise a notification that outlives route changes. */
export const useToastStore = create<ToastState>()((set, get) => ({
  toasts: [],

  addToast: (message, kind = "success") => {
    const id = nextToastId++;
    set((state) => ({ toasts: [...state.toasts, { id, kind, message }] }));
    setTimeout(() => get().dismissToast(id), TOAST_DURATION_MS);
  },

  dismissToast: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));