import { DATA_URLS } from "../config";
import type { FitnessClass } from "../types";
import { delay, fetchJson } from "./http";

export async function getClasses(): Promise<FitnessClass[]> {
  const classes = await fetchJson<FitnessClass[]>(DATA_URLS.classes);
  await delay();
  return classes;
}