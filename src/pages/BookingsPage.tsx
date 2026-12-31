import { useState } from "react";
import { Link } from "react-router-dom";
import BookingItem from "../components/bookings/BookingItem";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import EmptyState from "../components/ui/EmptyState";
import ErrorMessage from "../components/ui/ErrorMessage";
import Notice from "../components/ui/Notice";
import PageHeader from "../components/ui/PageHeader";
import Spinner from "../components/ui/Spinner";
import { useBookings } from "../hooks/useBookings";
import { useClasses } from "../hooks/useClasses";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { getErrorMessage } from "../services/http";
import { useBookingsStore } from "../store/bookingsStore";
import { useToastStore } from "../store/toastStore";
import type { Booking } from "../types";
import { buttonClass } from "../utils/classNames";
import { formatDate } from "../utils/dates";

export default function BookingsPage() {
  useDocumentTitle("My bookings");
  const bookingsState = useBookings();
  const classesState = useClasses();
  const removeBooking = useBookingsStore((state) => state.removeBooking);
  const addToast = useToastStore((state) => state.addToast);

  // Local UI state: which booking is awaiting delete confirmation.
  const [bookingToDelete, setBookingToDelete] = useState<Booking | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const classTitles = new Map(classesState.classes.map((c) => [c.id, c.title]));
  const sorted = [...bookingsState.bookings].sort((a, b) =>
    a.sessionDate.localeCompare(b.sessionDate),
  );

  const isLoading =
    bookingsState.status === "idle" ||
    bookingsState.status === "loading" ||
    classesState.status === "idle" ||
    classesState.status === "loading";
  const loadError = bookingsState.error ?? classesState.error;

  function closeDialog() {
    setBookingToDelete(null);
    setDeleteError(null);
  }

  async function confirmDelete() {
    if (!bookingToDelete) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      await removeBooking(bookingToDelete.id);
      addToast(
        `Booking for ${formatDate(bookingToDelete.sessionDate)} deleted.`,
      );
      closeDialog();
    } catch (error) {
      setDeleteError(getErrorMessage(error));
    } finally {
      setDeleting(false);
    }
  }

  function retry() {
    void bookingsState.reload();
    void classesState.reload();
  }

  return (
    <>
      <PageHeader
        title="My bookings"
        description="View, change or cancel your upcoming sessions."
        actions={
          <Link className={buttonClass("primary")} to="/classes">
            Book another class
          </Link>
        }
      />

      <Notice>
        <p>
          This demo has no database. Changes are kept in memory and will reset
          when you refresh the page.
        </p>
      </Notice>

      {isLoading && !loadError && <Spinner label="Loading your bookings…" />}
      {loadError && <ErrorMessage message={loadError} onRetry={retry} />}

      {!isLoading && !loadError && sorted.length === 0 && (
        <EmptyState
          title="No bookings yet"
          description="When you book a class it will appear here."
        >
          <Link className={buttonClass("primary")} to="/classes">
            Browse classes
          </Link>
        </EmptyState>
      )}

      {!isLoading && !loadError && sorted.length > 0 && (
        <ul className="booking-list" aria-label="Your bookings">
          {sorted.map((booking) => (
            <BookingItem
              key={booking.id}
              booking={booking}
              classTitle={classTitles.get(booking.classId) ?? "Unknown class"}
              onDelete={setBookingToDelete}
            />
          ))}
        </ul>
      )}

      {bookingToDelete && (
        <ConfirmDialog
          title="Delete this booking?"
          message={`${classTitles.get(bookingToDelete.classId) ?? "This class"} on ${formatDate(bookingToDelete.sessionDate)} will be removed. This cannot be undone.`}
          confirmLabel="Yes, delete"
          busy={deleting}
          error={deleteError}
          onConfirm={() => void confirmDelete()}
          onCancel={closeDialog}
        />
      )}
    </>
  );
}