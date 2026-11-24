import type { ComponentProps } from "react";

export function Badge({ className = "", ...props }: ComponentProps<"span">) {
  return (
    <span
      {...props}
      className={`inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-3 py-0.5 text-xs font-medium text-muted ${className}`}
    />
  );
}

export function Card({ className = "", ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={`rounded-2xl border border-border bg-surface-subtle/80 p-6 shadow-xs transition-all duration-200 hover:border-control-border hover:bg-surface ${className}`}
    />
  );
}
