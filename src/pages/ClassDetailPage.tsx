import { Link, useParams } from "react-router-dom";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import ErrorMessage from "../components/ui/ErrorMessage";
import Spinner from "../components/ui/Spinner";
import SpotsBadge from "../components/classes/SpotsBadge";
import { useClasses } from "../hooks/useClasses";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useSpotsLeft } from "../hooks/useSpotsLeft";
import { buttonClass } from "../utils/classNames";

export default function ClassDetailPage() {
  const { classId } = useParams<{ classId: string }>();
  const { classes, status, error, reload } = useClasses();
  const getSpotsLeft = useSpotsLeft();

  const fitnessClass = classes.find((c) => String(c.id) === classId);
  useDocumentTitle(fitnessClass?.title ?? "Class details");

  if (status === "idle" || status === "loading")
    return <Spinner label="Loading class…" />;
  if (status === "error")
    return (
      <ErrorMessage
        message={error ?? "The class could not be loaded."}
        onRetry={reload}
      />
    );

  if (!fitnessClass) {
    return (
      <ErrorMessage
        title="Class not found"
        message="We could not find that class. It may have been removed."
      />
    );
  }

  const spotsLeft = getSpotsLeft(fitnessClass);

  return (
    <article className="detail">
      <p>
        <Link to="/classes">← Back to all classes</Link>
      </p>
      <h1>{fitnessClass.title}</h1>
      <div className="card__badges">
        <Badge tone="info">{fitnessClass.category}</Badge>
        <Badge>{fitnessClass.level}</Badge>
        <SpotsBadge spotsLeft={spotsLeft} />
      </div>
      <p className="detail__description">{fitnessClass.description}</p>

      <dl className="detail__facts">
        <div>
          <dt>When</dt>
          <dd>
            {fitnessClass.day}s at {fitnessClass.startTime}
          </dd>
        </div>
        <div>
          <dt>Duration</dt>
          <dd>{fitnessClass.durationMinutes} minutes</dd>
        </div>
        <div>
          <dt>Instructor</dt>
          <dd>{fitnessClass.instructor}</dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>{fitnessClass.location}</dd>
        </div>
        <div>
          <dt>Places left</dt>
          <dd>
            {spotsLeft} of {fitnessClass.capacity}
          </dd>
        </div>
      </dl>

      {spotsLeft > 0 ? (
        <Link
          className={buttonClass("primary")}
          to={`/bookings/new?classId=${fitnessClass.id}`}
        >
          Book this class
        </Link>
      ) : (
        <Button disabled>This class is full</Button>
      )}
    </article>
  );
}