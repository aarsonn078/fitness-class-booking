import { useState, type FormEvent } from "react";
import { MAX_ATTENDEES } from "../../config";
import { useSpotsLeft } from "../../hooks/useSpotsLeft";
import { getErrorMessage } from "../../services/http";
import type { BookingInput, FitnessClass } from "../../types";
import { nextOccurrence, toISODate } from "../../utils/dates";
import {
  validateBookingForm,
  type BookingFormValues,
} from "../../utils/validators";
import Button from "../ui/Button";
import FormField from "../ui/FormField";

interface BookingFormProps {
  mode: "create" | "edit";
  classes: readonly FitnessClass[];
  initialValues: BookingFormValues;
  /** The booking being edited, so its own places are not counted against capacity. */
  editingBookingId?: number;
  onSubmit: (input: BookingInput) => Promise<void>;
  onCancel: () => void;
}

type TouchedFields = Partial<Record<keyof BookingFormValues, boolean>>;

/** Controlled form shared by "create booking" and "edit booking". */
export default function BookingForm({
  mode,
  classes,
  initialValues,
  editingBookingId,
  onSubmit,
  onCancel,
}: BookingFormProps) {
  const [values, setValues] = useState<BookingFormValues>(initialValues);
  const [touched, setTouched] = useState<TouchedFields>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const getSpotsLeft = useSpotsLeft();

  const selectedClass =
    classes.find((c) => String(c.id) === values.classId) ?? null;
  const spotsLeft = selectedClass
    ? getSpotsLeft(selectedClass, editingBookingId)
    : 0;
  const errors = validateBookingForm(values, {
    classDay: selectedClass?.day ?? null,
    spotsLeft,
  });
  const errorCount = Object.keys(errors).length;
  const isValid = errorCount === 0;

  const shownError = (field: keyof BookingFormValues) =>
    touched[field] ? errors[field] : undefined;
  const markTouched = (field: keyof BookingFormValues) =>
    setTouched((prev) => ({ ...prev, [field]: true }));
  const update = (field: keyof BookingFormValues, value: string) =>
    setValues((prev) => ({ ...prev, [field]: value }));

  function handleClassChange(classId: string) {
    const next = classes.find((c) => String(c.id) === classId);
    setValues((prev) => ({
      ...prev,
      classId,
      // Suggest the next session of the newly chosen class.
      sessionDate: next
        ? toISODate(nextOccurrence(next.day))
        : prev.sessionDate,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValid || submitting) return;

    setSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit({
        classId: Number(values.classId),
        memberName: values.memberName.trim(),
        email: values.email.trim(),
        attendees: Number(values.attendees),
        sessionDate: values.sessionDate,
        notes: values.notes.trim(),
      });
    } catch (error) {
      setSubmitError(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      className="form"
      onSubmit={handleSubmit}
      noValidate
      aria-describedby="form-status"
    >
      {submitError && (
        <div className="alert alert--error" role="alert">
          <p>{submitError}</p>
        </div>
      )}

      <FormField
        id="booking-class"
        label="Class"
        required
        error={shownError("classId")}
        hint={
          selectedClass
            ? `Runs on ${selectedClass.day}s at ${selectedClass.startTime} in ${selectedClass.location}. ${spotsLeft} place${spotsLeft === 1 ? "" : "s"} left.`
            : undefined
        }
      >
        {(a11y) => (
          <select
            {...a11y}
            value={values.classId}
            onChange={(e) => handleClassChange(e.target.value)}
            onBlur={() => markTouched("classId")}
          >
            <option value="">Choose a class…</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title} ({c.day} {c.startTime})
              </option>
            ))}
          </select>
        )}
      </FormField>

      <FormField
        id="booking-name"
        label="Your name"
        required
        error={shownError("memberName")}
      >
        {(a11y) => (
          <input
            {...a11y}
            type="text"
            autoComplete="name"
            value={values.memberName}
            onChange={(e) => update("memberName", e.target.value)}
            onBlur={() => markTouched("memberName")}
          />
        )}
      </FormField>

      <FormField
        id="booking-email"
        label="Email"
        required
        error={shownError("email")}
      >
        {(a11y) => (
          <input
            {...a11y}
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            onBlur={() => markTouched("email")}
          />
        )}
      </FormField>

      <div className="form__row">
        <FormField
          id="booking-attendees"
          label="Number of people"
          required
          error={shownError("attendees")}
          hint={`Up to ${MAX_ATTENDEES} people per booking.`}
        >
          {(a11y) => (
            <input
              {...a11y}
              type="number"
              inputMode="numeric"
              min={1}
              max={MAX_ATTENDEES}
              value={values.attendees}
              onChange={(e) => update("attendees", e.target.value)}
              onBlur={() => markTouched("attendees")}
            />
          )}
        </FormField>

        <FormField
          id="booking-date"
          label="Session date"
          required
          error={shownError("sessionDate")}
        >
          {(a11y) => (
            <input
              {...a11y}
              type="date"
              min={toISODate(new Date())}
              value={values.sessionDate}
              onChange={(e) => update("sessionDate", e.target.value)}
              onBlur={() => markTouched("sessionDate")}
            />
          )}
        </FormField>
      </div>

      <FormField
        id="booking-notes"
        label="Notes (optional)"
        error={shownError("notes")}
        hint={`${values.notes.length}/200 characters`}
      >
        {(a11y) => (
          <textarea
            {...a11y}
            rows={3}
            value={values.notes}
            onChange={(e) => update("notes", e.target.value)}
            onBlur={() => markTouched("notes")}
          />
        )}
      </FormField>

      <p id="form-status" className="form__status" aria-live="polite">
        {isValid
          ? "All details look good."
          : `${errorCount} field${errorCount === 1 ? "" : "s"} still need${errorCount === 1 ? "s" : ""} attention before you can save.`}
      </p>

      <div className="form__actions">
        <Button type="submit" disabled={!isValid || submitting}>
          {submitting
            ? "Saving…"
            : mode === "create"
              ? "Confirm booking"
              : "Save changes"}
        </Button>
        <Button variant="secondary" onClick={onCancel} disabled={submitting}>
          Cancel
        </Button>
      </div>
    </form>
  );
}