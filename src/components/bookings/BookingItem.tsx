import { Link } from "react-router-dom";
import type { Booking } from "../../types";
import { buttonClass } from "../../utils/classNames";
import { formatDate, isPastISODate } from "../../utils/dates";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

interface BookingItemProps {
  booking: Booking;
  classTitle: string;
  onDelete: (booking: Booking) => void;
}

export default function BookingItem({
  booking,
  classTitle,
  onDelete,
}: BookingItemProps) {
  const isPast = isPastISODate(booking.sessionDate);

  return (
    <li>
      <article className="booking">
        <div className="booking__header">
          <h2 className="booking__title">{classTitle}</h2>
          {isPast ? (
            <Badge>Past session</Badge>
          ) : (
            <Badge tone="success">Upcoming</Badge>
          )}
        </div>
        <dl className="booking__details">
          <div>
            <dt>Date</dt>
            <dd>{formatDate(booking.sessionDate)}</dd>
          </div>
          <div>
            <dt>People</dt>
            <dd>{booking.attendees}</dd>
          </div>
          <div>
            <dt>Booked by</dt>
            <dd>{booking.memberName}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{booking.email}</dd>
          </div>
          {booking.notes && (
            <div className="booking__notes">
              <dt>Notes</dt>
              <dd>{booking.notes}</dd>
            </div>
          )}
        </dl>
        <div className="booking__actions">
          <Link
            className={buttonClass("secondary")}
            to={`/bookings/${booking.id}/edit`}
            aria-label={`Edit booking for ${classTitle} on ${formatDate(booking.sessionDate)}`}
          >
            Edit
          </Link>
          <Button
            variant="danger"
            onClick={() => onDelete(booking)}
            aria-label={`Delete booking for ${classTitle} on ${formatDate(booking.sessionDate)}`}
          >
            Delete
          </Button>
        </div>
      </article>
    </li>
  );
}