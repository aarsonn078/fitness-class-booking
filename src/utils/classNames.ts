export type ButtonVariant = "primary" | "secondary" | "danger";

export function buttonClass(variant: ButtonVariant = "primary", extra?: string): string {
  return ["btn", `btn--${variant}`, extra].filter(Boolean).join(" ");
}
