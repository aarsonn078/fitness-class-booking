import { useRef } from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";

/** The shared page frame: skip link, header, main content and footer. */
export default function Layout() {
  const mainRef = useRef<HTMLElement>(null);

  return (
    <div className="app-shell">
      {/* A button (not a #link) because a #link would clash with HashRouter. */}
      <button
        type="button"
        className="skip-link"
        onClick={() => mainRef.current?.focus()}
      >
        Skip to main content
      </button>
      <Navbar />
      <main ref={mainRef} tabIndex={-1} className="container main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}