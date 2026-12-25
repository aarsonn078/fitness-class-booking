import { useEffect } from "react";

/** Sets the browser tab title so screen-reader users know which page they are on. */
export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = `${title} | FitPulse`;
  }, [title]);
}