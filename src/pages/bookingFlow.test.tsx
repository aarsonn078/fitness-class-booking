import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../App";
import { resetBookingDatabase } from "../services/bookingService";
import { DEMO_ACCOUNT } from "../services/authService";
import { useAuthStore } from "../store/authStore";
import { useBookingsStore } from "../store/bookingsStore";
import { useClassesStore } from "../store/classesStore";
import { jsonResponse } from "../test/fixtures";

/** Serves the real files from public/data, exactly as the browser would fetch them. */
function stubFetchWithPublicData() {
  vi.stubGlobal(
    "fetch",
    vi.fn((url: string) => {
      const file = url.split("/").pop() ?? "";
      const path = resolve(__dirname, "../../public/data", file);
      return Promise.resolve(
        jsonResponse(JSON.parse(readFileSync(path, "utf-8"))),
      );
    }),
  );
}

async function renderSignedIn(path: string) {
  await useAuthStore.getState().login(DEMO_ACCOUNT);
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  window.scrollTo = vi.fn();
  resetBookingDatabase();
  useClassesStore.setState({ items: [], status: "idle", error: null });
  useBookingsStore.getState().reset();
  stubFetchWithPublicData();
});
afterEach(() => vi.unstubAllGlobals());

describe("booking CRUD through the UI", () => {
  it("lists the seed bookings, then deletes one after confirmation", async () => {
    await renderSignedIn("/bookings");
    const list = await screen.findByRole("list", { name: "Your bookings" });
    expect(within(list).getAllByRole("article")).toHaveLength(5);

    await userEvent.click(
      screen.getAllByRole("button", {
        name: /delete booking for sunrise vinyasa yoga/i,
      })[0],
    );
    const dialog = await screen.findByRole("alertdialog");
    expect(dialog).toHaveTextContent("Sunrise Vinyasa Yoga");
    await userEvent.click(
      within(dialog).getByRole("button", { name: "Yes, delete" }),
    );

    await vi.waitFor(() =>
      expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument(),
    );
    expect(
      within(screen.getByRole("list", { name: "Your bookings" })).getAllByRole(
        "article",
      ),
    ).toHaveLength(4);
  });

  it("keeps the booking when the member cancels the confirmation", async () => {
    await renderSignedIn("/bookings");
    await screen.findByRole("list", { name: "Your bookings" });
    await userEvent.click(
      screen.getAllByRole("button", { name: /^delete booking/i })[0],
    );
    await userEvent.click(
      await screen.findByRole("button", { name: "Keep it" }),
    );
    expect(
      within(screen.getByRole("list", { name: "Your bookings" })).getAllByRole(
        "article",
      ),
    ).toHaveLength(5);
  });

  it("creates a booking from the class detail page", async () => {
    await renderSignedIn("/classes/9"); // Evening Yin Yoga (Wednesdays)
    await userEvent.click(
      await screen.findByRole("link", { name: "Book this class" }),
    );

    const submit = await screen.findByRole("button", {
      name: "Confirm booking",
    });
    expect(screen.getByLabelText(/your name/i)).toHaveValue("Demo Member"); // pre-filled
    expect(submit).toBeEnabled();

    await userEvent.click(submit);
    const list = await screen.findByRole("list", { name: "Your bookings" });
    expect(within(list).getAllByRole("article")).toHaveLength(6);
    expect(within(list).getByText("Evening Yin Yoga")).toBeInTheDocument();
  });

  it("pre-populates the edit form and saves changes", async () => {
    await renderSignedIn("/bookings");
    await screen.findByRole("list", { name: "Your bookings" });
    await userEvent.click(
      screen.getAllByRole("link", { name: /^edit booking/i })[0],
    );

    const people = await screen.findByLabelText(/number of people/i);
    expect(people).toHaveValue(1);

    await userEvent.clear(people);
    await userEvent.type(people, "3");
    await userEvent.click(screen.getByRole("button", { name: "Save changes" }));

    const list = await screen.findByRole("list", { name: "Your bookings" });
    expect(within(list).getAllByText("3").length).toBeGreaterThan(0);
  });

  it("blocks a booking on a day the class does not run", async () => {
    await renderSignedIn("/bookings/new?classId=1"); // Mondays
    const date = await screen.findByLabelText(/session date/i);
    fireDateChange(date, "2099-01-06"); // a Tuesday
    await userEvent.tab();

    expect(await screen.findByText(/runs on Mondays/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Confirm booking" }),
    ).toBeDisabled();
  });
});

describe("routing", () => {
  it("redirects guests away from /bookings and shows the 404 page for unknown routes", async () => {
    useAuthStore.getState().logout();
    const { unmount } = render(
      <MemoryRouter initialEntries={["/bookings"]}>
        <App />
      </MemoryRouter>,
    );
    expect(
      await screen.findByRole("heading", { name: "Sign in" }),
    ).toBeInTheDocument();
    unmount();

    render(
      <MemoryRouter initialEntries={["/does-not-exist"]}>
        <App />
      </MemoryRouter>,
    );
    expect(
      await screen.findByRole("heading", { name: /404/ }),
    ).toBeInTheDocument();
  });
});

function fireDateChange(input: HTMLElement, value: string) {
  // user-event cannot type into <input type="date"> in jsdom, so set the value natively.
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;
  act(() => {
    setter?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}