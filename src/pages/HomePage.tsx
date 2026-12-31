import { Link } from "react-router-dom";
import ClassCard from "../components/classes/ClassCard";
import ErrorMessage from "../components/ui/ErrorMessage";
import Spinner from "../components/ui/Spinner";
import { useClasses } from "../hooks/useClasses";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useSpotsLeft } from "../hooks/useSpotsLeft";
import { buttonClass } from "../utils/classNames";
import { DEFAULT_FILTERS, filterAndSortClasses } from "../utils/filterClasses";

const FEATURES = [
  {
    title: "Browse and filter",
    text: "Search by instructor, type, level or day to find the right session.",
  },
  {
    title: "Book in seconds",
    text: "Reserve places for yourself and up to three friends with one short form.",
  },
  {
    title: "Stay in control",
    text: "Change or cancel any booking whenever your plans change.",
  },
] as const;

export default function HomePage() {
  useDocumentTitle("Home");
  const { classes, status, error, reload } = useClasses();
  const getSpotsLeft = useSpotsLeft();

  const featured = filterAndSortClasses(classes, DEFAULT_FILTERS, getSpotsLeft)
    .filter((c) => getSpotsLeft(c) > 0)
    .slice(0, 3);

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <h1 id="hero-title">Find your next class. Book it in seconds.</h1>
        <p>
          From sunrise yoga to heavy lifts, FitPulse has a session for every
          goal and every level.
        </p>
        <div className="hero__actions">
          <Link className={buttonClass("primary")} to="/classes">
            Browse classes
          </Link>
          <Link className={buttonClass("secondary")} to="/bookings">
            My bookings
          </Link>
        </div>
      </section>

      <section aria-labelledby="featured-title" className="section">
        <h2 id="featured-title">Classes with places available</h2>
        {(status === "idle" || status === "loading") && (
          <Spinner label="Loading classes…" />
        )}
        {status === "error" && (
          <ErrorMessage
            message={error ?? "Classes could not be loaded."}
            onRetry={reload}
          />
        )}
        {status === "success" && (
          <div className="grid">
            {featured.map((c) => (
              <ClassCard
                key={c.id}
                fitnessClass={c}
                spotsLeft={getSpotsLeft(c)}
              />
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="why-title" className="section">
        <h2 id="why-title">Why members love FitPulse</h2>
        <ul className="features">
          {FEATURES.map((f) => (
            <li key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}