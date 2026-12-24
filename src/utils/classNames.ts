export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";

/** Joins truthy class names into a single string. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** Lets <Link> elements look like buttons without duplicating the styles. */
export function buttonClass(
  variant: ButtonVariant = "primary",
  extra?: string,
): string {
  return cx("btn", `btn--${variant}`, extra);
}