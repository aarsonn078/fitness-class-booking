import { create } from "zustand";
import { getClasses } from "../services/classService";
import { getErrorMessage } from "../services/http";
import type { FitnessClass, LoadStatus } from "../types";

interface ClassesState {
  classes: FitnessClass[];
  items: FitnessClass[];
  status: LoadStatus;
  error: string | null;
  fetchClasses: () => Promise<void>;
}

export const useClassesStore = create<ClassesState>()((set, get) => ({
  classes: [], items: [], status: "idle", error: null,
  fetchClasses: async () => {
    const { status } = get();
    if (status === "loading" || status === "success") return;
    set({ status: "loading", error: null });
    try {
      const classes = await getClasses();
      set({ classes, items: classes, status: "success", error: null });
    } catch (error) {
      set({ status: "error", error: getErrorMessage(error) });
    }
  },
}));
