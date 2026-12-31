import { Link } from "react-router-dom";
import type { FitnessClass } from "../../types";
import { buttonClass } from "../../utils/classNames";
import Badge from "../ui/Badge";
import SpotsBadge from "./SpotsBadge";

interface ClassCardProps {
  fitnessClass: FitnessClass;
  spotsLeft: number;
}

/** Summary card used on the home page and in the class list. */
export default function ClassCard({ fitnessClass, spotsLeft }: ClassCardProps) {
  const {
    id,
    title,
    category,
    level,
    instructor,
    day,
    startTime,
    durationMinutes,
    location,
  } = fitnessClass;

  return (
    <article className="card">
      <h3 className="card__title">
        <Link to={`/classes/${id}`}>{title}</Link>
      </h3>
      <p className="card__meta">
        {day}s at {startTime} · {durationMinutes} min · {location}
      </p>
      <p className="card__meta">with {instructor}</p>
      <div className="card__badges">
        <Badge tone="info">{category}</Badge>
        <Badge>{level}</Badge>
        <SpotsBadge spotsLeft={spotsLeft} />
      </div>
      <Link
        className={buttonClass("secondary")}
        to={`/classes/${id}`}
        aria-label={`View details for ${title}`}
      >
        View details
      </Link>
    </article>
  );
}