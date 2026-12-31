// BASE_URL is "/" in development and "/<repository-name>/" on GitHub Pages.
const base = import.meta.env.BASE_URL;

/** The only place the JSON file paths are written. */
export const DATA_URLS = {
  classes: `${base}data/classes.json`,
  bookings: `${base}data/bookings.json`,
};

export const MAX_ATTENDEES = 4;
export const CLASSES_PER_PAGE = 6;
