import type { ComponentPropsWithoutRef } from "react";

type Variant = "primary" | "secondary";

export function Button({
  className = "", variant = "primary", type = "button", ...props
}: ComponentPropsWithoutRef<"button"> & { variant?: Variant }) {
  return <button type={type} className={`button button--${variant} ${className}`} {...props} />;
}

export function ButtonLink({
  className = "", variant = "primary", ...props
}: ComponentPropsWithoutRef<"a"> & { variant?: Variant }) {
  return <a className={`button button--${variant} ${className}`} {...props} />;
}
