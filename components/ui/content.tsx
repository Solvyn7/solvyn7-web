import type { ComponentProps } from "react";

export function Badge({ className = "", ...props }: ComponentProps<"span">) {
  return (
    <span
      {...props}
      className={`inline-flex rounded-full border border-control-border px-2 py-1 text-small ${className}`}
    />
  );
}

export function Card({ className = "", ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={`rounded-panel border border-border bg-surface p-6 ${className}`}
    />
  );
}
