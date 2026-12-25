import { useEffect } from "react";
import { useClassesStore } from "../store/classesStore";

export function useClasses() {
  const classes = useClassesStore((state) => state.items);
  const status = useClassesStore((state) => state.status);
  const error = useClassesStore((state) => state.error);
  const fetchClasses = useClassesStore((state) => state.fetchClasses);

  useEffect(() => {
    void fetchClasses();
  }, [fetchClasses]);

  return { classes, status, error, reload: () => fetchClasses(true) };
}