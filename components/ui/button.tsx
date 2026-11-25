import type { ComponentProps } from "react";

const variants = {
  primary:
    "border-transparent bg-foreground text-background enabled:hover:bg-accent-hover enabled:hover:text-on-accent shadow-xs",
  secondary:
    "border-control-border bg-surface-subtle text-foreground enabled:hover:border-transparent enabled:hover:bg-accent-hover enabled:hover:text-on-accent",
  accent:
    "border-transparent bg-accent text-on-accent enabled:hover:bg-accent-hover shadow-xs",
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
      className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border px-5 py-2 text-xs sm:text-sm font-medium transition-all duration-feedback focus-visible:outline-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
    >
      {children}
    </button>
  );
}
