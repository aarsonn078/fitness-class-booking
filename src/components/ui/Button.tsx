import type { ComponentProps } from "react";
import { buttonClass, type ButtonVariant } from "../../utils/classNames";

interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

/** Accessible, typed button used for every action in the app. Defaults to type="button". */
export default function Button({
  variant = "primary",
  fullWidth = false,
  className,
  type = "button",
  ...rest
}: ButtonProps) {
  const classes = [
    buttonClass(variant, fullWidth ? "btn--block" : undefined),
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return <button type={type} className={classes} {...rest} />;
}