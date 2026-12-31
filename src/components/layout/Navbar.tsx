import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import Button from "../ui/Button";

export default function Navbar() {
  const session = useAuthStore((state) => state.session);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand">
          FitPulse
        </Link>
        <nav aria-label="Primary">
          <ul>
            <li>
              <NavLink to="/" end>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/classes">Classes</NavLink>
            </li>
            {session && (
              <li>
                <NavLink to="/bookings">My bookings</NavLink>
              </li>
            )}
            <li>
              {session ? (
                <Button variant="secondary" onClick={handleLogout}>
                  Sign out
                </Button>
              ) : (
                <NavLink to="/login">Sign in</NavLink>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}