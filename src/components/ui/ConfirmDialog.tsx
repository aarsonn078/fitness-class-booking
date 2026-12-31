import Button from "./Button";
interface ConfirmDialogProps {
  title: string; message: string; confirmLabel?: string; busy?: boolean;
  error?: string | null; onConfirm: () => void; onCancel: () => void;
}
export default function ConfirmDialog({ title, message, confirmLabel = "Confirm", busy = false, error, onConfirm, onCancel }: ConfirmDialogProps) {
  return <div className="dialog-backdrop"><section className="dialog" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-message">
    <h2 id="confirm-title">{title}</h2><p id="confirm-message">{message}</p>
    {error && <p role="alert" className="field__error">{error}</p>}
    <div className="form__actions"><Button variant="danger" onClick={onConfirm} disabled={busy}>{busy ? "Deleting…" : confirmLabel}</Button><Button variant="secondary" onClick={onCancel} disabled={busy}>Keep it</Button></div>
  </section></div>;
}
