/**
 * Central place for configuration values so that paths and timings
 * are never duplicated across the code base.
 */

// BASE_URL is "/" in development and "/<repository-name>/" on GitHub Pages.
const base = import.meta.env.BASE_URL;

export const DATA_URLS = {
  classes: `${base}data/classes.json`,
  bookings: `${base}data/bookings.json`,
} as const;

/** Artificial latency so loading states are visible, as with a real API. */
export const SIMULATED_DELAY_MS = import.meta.env.MODE === "test" ? 0 : 500;

/** Simulated access tokens are valid for 30 minutes. */
export const TOKEN_LIFETIME_MS = 30 * 60 * 1000;

export const SESSION_STORAGE_KEY = "fitpulse.session";

export const MAX_ATTENDEES = 4;
export const CLASSES_PER_PAGE = 6;
