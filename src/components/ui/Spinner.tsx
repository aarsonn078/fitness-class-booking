interface SpinnerProps {
  label?: string;
}

/** Loading indicator announced politely to screen readers. */
export default function Spinner({ label = "Loading…" }: SpinnerProps) {
  return (
    <div className="spinner-wrap" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}