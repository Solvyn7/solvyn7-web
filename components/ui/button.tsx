import type { ComponentProps } from "react";

const variants = {
  primary: "border-primary bg-primary text-on-primary enabled:hover:opacity-85",
  secondary:
    "border-control-border bg-background text-foreground enabled:hover:bg-surface",
  accent:
    "border-control-border bg-accent text-on-accent enabled:hover:underline",
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
  pending?: boolean;
};

export function Button({
  variant = "primary",
  pending = false,
  disabled,
  type = "button",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`inline-flex min-h-11 items-center justify-center rounded-control border px-4 py-2 text-small transition-colors duration-feedback disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
    >
      {children}
    </button>
  );
}
