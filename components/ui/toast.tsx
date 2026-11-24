"use client";

import { Button } from "./button";

type ToastProps = {
  message?: string;
  tone?: "status" | "error";
  onDismiss?: () => void;
};

export function Toast({ message, tone = "status", onDismiss }: ToastProps) {
  return (
    <div
      className={
        message
          ? "flex items-center gap-3 rounded-2xl border border-border bg-surface-subtle p-3.5 shadow-overlay backdrop-blur-md"
          : undefined
      }
    >
      <div
        className={tone === "status" && message ? "text-xs sm:text-sm text-foreground" : "sr-only"}
        role="status"
      >
        {tone === "status" ? message : null}
      </div>
      <div
        className={tone === "error" && message ? "text-xs sm:text-sm text-danger font-medium" : "sr-only"}
        role="alert"
      >
        {tone === "error" && message ? (
          <>
            <strong>Error:</strong> {message}
          </>
        ) : null}
      </div>
      {message && onDismiss && (
        <Button variant="secondary" onClick={onDismiss} className="text-xs">
          Dismiss
        </Button>
      )}
    </div>
  );
}
