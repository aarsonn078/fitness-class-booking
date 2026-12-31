import { create } from "zustand";
interface ToastState { message: string | null; addToast: (message: string) => void; clearToast: () => void; }
export const useToastStore = create<ToastState>()((set) => ({
  message: null,
  addToast: (message) => set({ message }),
  clearToast: () => set({ message: null }),
}));
