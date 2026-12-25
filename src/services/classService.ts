import { DATA_URLS } from "../config";
import type { FitnessClass } from "../types";
import { delay, fetchJson } from "./http";

/** Loads the raw class list without any artificial latency. */
export function fetchClassData(): Promise<FitnessClass[]> {
  return fetchJson<FitnessClass[]>(DATA_URLS.classes);
}

export async function getClasses(): Promise<FitnessClass[]> {
  const classes = await fetchClassData();
  await delay();
  return classes;
}