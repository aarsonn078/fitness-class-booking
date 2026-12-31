import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Layout from "./components/layout/Layout";
import ClassDetailPage from "./pages/ClassDetailPage";
import ClassesPage from "./pages/ClassesPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";

// Code splitting: member-only pages are downloaded only when first visited.
const BookingsPage = lazy(() => import("./pages/BookingsPage"));
const BookingFormPage = lazy(() => import("./pages/BookingFormPage"));

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="classes" element={<ClassesPage />} />
        <Route path="classes/:classId" element={<ClassDetailPage />} />
        <Route path="login" element={<LoginPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="bookings" element={<BookingsPage />} />
          <Route
            path="bookings/new"
            element={<BookingFormPage mode="create" />}
          />
          <Route
            path="bookings/:bookingId/edit"
            element={<BookingFormPage mode="edit" />}
          />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}