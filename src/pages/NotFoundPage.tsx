import { Link } from "react-router-dom";
import EmptyState from "../components/ui/EmptyState";

export default function NotFoundPage() {
  return (
    <EmptyState
      title="404 – Page not found"
      description="The page you are looking for does not exist or has moved."
    >
      <Link className="btn btn--primary" to="/">
        Go to the home page
      </Link>
    </EmptyState>
  );
}