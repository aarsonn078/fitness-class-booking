import { create } from "zustand";
import { getErrorMessage } from "../services/http";
import { getClasses } from "../services/classService";
import type { FitnessClass, LoadStatus } from "../types";

interface ClassesState {
  items: FitnessClass[];
  status: LoadStatus;
  error: string | null;
  /** Loads classes once; pass force to refetch (for example after an error). */
  fetchClasses: (force?: boolean) => Promise<void>;
}

/**
 * Server state held in Zustand: one cached copy shared by every page,
 * so navigating between routes never triggers a second request.
 */
export const useClassesStore = create<ClassesState>()((set, get) => ({
  items: [],
  status: "idle",
  error: null,

  fetchClasses: async (force = false) => {
    const { status } = get();
    if (status === "loading" || (status === "success" && !force)) return;
    set({ status: "loading", error: null });
    try {
      const items = await getClasses();
      set({ items, status: "success" });
    } catch (error) {
      set({ status: "error", error: getErrorMessage(error) });
    }
  },
}));