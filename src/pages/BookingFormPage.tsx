import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import BookingForm from "../components/bookings/BookingForm";
import ErrorMessage from "../components/ui/ErrorMessage";
import PageHeader from "../components/ui/PageHeader";
import Spinner from "../components/ui/Spinner";
import { useBookings } from "../hooks/useBookings";
import { useClasses } from "../hooks/useClasses";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useAuthStore } from "../store/authStore";
import { useBookingsStore } from "../store/bookingsStore";
import { useToastStore } from "../store/toastStore";
import type { Booking, BookingInput, FitnessClass } from "../types";
import { buttonClass } from "../utils/classNames";
import { nextOccurrence, toISODate } from "../utils/dates";
import type { BookingFormValues } from "../utils/validators";

interface BookingFormPageProps {
  mode: "create" | "edit";
}

function valuesFromBooking(booking: Booking): BookingFormValues {
  return {
    classId: String(booking.classId),
    memberName: booking.memberName,
    email: booking.email,
    attendees: String(booking.attendees),
    sessionDate: booking.sessionDate,
    notes: booking.notes,
  };
}

/** Handles both "create" (/bookings/new) and "edit" (/bookings/:bookingId/edit). */
export default function BookingFormPage({ mode }: BookingFormPageProps) {
  useDocumentTitle(mode === "create" ? "New booking" : "Edit booking");
  const navigate = useNavigate();
  const { bookingId } = useParams<{ bookingId: string }>();
  const [searchParams] = useSearchParams();

  const classesState = useClasses();
  const bookingsState = useBookings();
  const user = useAuthStore((state) => state.session?.user);
  const addBooking = useBookingsStore((state) => state.addBooking);
  const editBooking = useBookingsStore((state) => state.editBooking);
  const addToast = useToastStore((state) => state.addToast);

  const isLoading =
    ["idle", "loading"].includes(classesState.status) ||
    ["idle", "loading"].includes(bookingsState.status);
  const loadError = classesState.error ?? bookingsState.error;

  if (loadError) {
    return (
      <ErrorMessage
        message={loadError}
        onRetry={() => {
          void classesState.reload();
          void bookingsState.reload();
        }}
      />
    );
  }
  if (isLoading) return <Spinner label="Loading booking form…" />;

  const editing =
    mode === "edit"
      ? bookingsState.bookings.find((b) => String(b.id) === bookingId)
      : undefined;

  if (mode === "edit" && !editing) {
    return (
      <>
        <ErrorMessage
          title="Booking not found"
          message="That booking does not exist or has already been deleted."
        />
        <p>
          <Link className={buttonClass("secondary")} to="/bookings">
            Back to my bookings
          </Link>
        </p>
      </>
    );
  }

  let initialValues: BookingFormValues;
  if (editing) {
    initialValues = valuesFromBooking(editing);
  } else {
    const preselected: FitnessClass | undefined = classesState.classes.find(
      (c) => String(c.id) === searchParams.get("classId"),
    );
    initialValues = {
      classId: preselected ? String(preselected.id) : "",
      memberName: user?.name ?? "",
      email: user?.email ?? "",
      attendees: "1",
      sessionDate: preselected
        ? toISODate(nextOccurrence(preselected.day))
        : "",
      notes: "",
    };
  }

  async function handleSubmit(input: BookingInput) {
    if (editing) {
      await editBooking(editing.id, input);
      addToast("Booking updated.");
    } else {
      await addBooking(input);
      addToast("Booking confirmed. See you in class!");
    }
    navigate("/bookings");
  }

  return (
    <div className="narrow">
      <PageHeader
        title={mode === "create" ? "Book a class" : "Edit booking"}
        description={
          mode === "create"
            ? "Fill in your details to reserve a place."
            : "Update the details below. Your current values are pre-filled."
        }
      />
      <BookingForm
        mode={mode}
        classes={classesState.classes}
        initialValues={initialValues}
        editingBookingId={editing?.id}
        onSubmit={handleSubmit}
        onCancel={() => navigate("/bookings")}
      />
    </div>
  );
}