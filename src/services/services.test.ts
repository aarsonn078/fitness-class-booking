import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  fullClass,
  jsonResponse,
  sampleBooking,
  sampleClass,
} from "../test/fixtures";
import { DEMO_ACCOUNT, login } from "./authService";
import {
  createBooking,
  deleteBooking,
  getBookings,
  resetBookingDatabase,
  updateBooking,
} from "./bookingService";
import { getClasses } from "./classService";
import { ApiError } from "./http";

function mockFetch(routes: Record<string, unknown>) {
  const fetchMock = vi.fn((url: string) => {
    const key = Object.keys(routes).find((path) => url.endsWith(path));
    return Promise.resolve(
      key ? jsonResponse(routes[key]) : jsonResponse({}, false, 404),
    );
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

beforeEach(() => resetBookingDatabase());
afterEach(() => vi.unstubAllGlobals());

describe("classService", () => {
  it("returns the classes read from the JSON file", async () => {
    mockFetch({ "classes.json": [sampleClass] });
    await expect(getClasses()).resolves.toEqual([sampleClass]);
  });

  it("turns an HTTP failure into a friendly ApiError", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(jsonResponse(null, false, 500)),
    );
    await expect(getClasses()).rejects.toThrow(ApiError);
    await expect(getClasses()).rejects.toThrow(/\(500\)/);
  });

  it("handles a network failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("offline")));
    await expect(getClasses()).rejects.toThrow(/could not reach the server/i);
  });
});

describe("bookingService CRUD", () => {
  beforeEach(() => {
    mockFetch({
      "classes.json": [sampleClass, fullClass],
      "bookings.json": [sampleBooking],
    });
  });

  it("reads, creates, updates and deletes bookings", async () => {
    expect(await getBookings()).toHaveLength(1);

    const created = await createBooking({
      classId: 1,
      memberName: "Sam",
      email: "sam@example.com",
      attendees: 1,
      sessionDate: "2027-01-18",
      notes: "",
    });
    expect(created.id).toBe(2);
    expect(await getBookings()).toHaveLength(2);

    const updated = await updateBooking(created.id, {
      ...created,
      attendees: 2,
    });
    expect(updated.attendees).toBe(2);

    await deleteBooking(created.id);
    expect(await getBookings()).toHaveLength(1);
  });

  it("rejects a booking that exceeds the places left", async () => {
    await expect(
      createBooking({
        classId: 2,
        memberName: "Sam",
        email: "sam@example.com",
        attendees: 1,
        sessionDate: "2027-01-15",
        notes: "",
      }),
    ).rejects.toThrow(/full/i);
  });

  it("reports an error when deleting a booking that does not exist", async () => {
    await expect(deleteBooking(999)).rejects.toThrow(/already been removed/i);
  });
});

describe("authService", () => {
  it("returns a session with a token and expiry for the demo account", async () => {
    const session = await login({
      email: ` ${DEMO_ACCOUNT.email.toUpperCase()} `,
      password: DEMO_ACCOUNT.password,
    });
    expect(session.token.split(".")).toHaveLength(3);
    expect(session.expiresAt).toBeGreaterThan(Date.now());
  });

  it("rejects wrong credentials", async () => {
    await expect(
      login({ email: DEMO_ACCOUNT.email, password: "wrong-password" }),
    ).rejects.toThrow(/incorrect/i);
  });
});