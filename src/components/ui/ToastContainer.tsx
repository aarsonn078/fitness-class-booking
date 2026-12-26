import { useToastStore } from "../../store/toastStore";
import Button from "./Button";

/** Global notifications, announced politely by screen readers. */
export default function ToastContainer() {
  const toasts = useToastStore((state) => state.toasts);
  const dismissToast = useToastStore((state) => state.dismissToast);

  return (
    <div
      className="toasts"
      role="status"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast--${toast.kind}`}>
          <p>{toast.message}</p>
          <Button
            variant="ghost"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
          >
            ×
          </Button>
        </div>
      ))}
    </div>
  );
}