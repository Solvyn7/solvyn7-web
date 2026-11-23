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
          ? "flex items-center gap-3 rounded-panel border border-control-border bg-surface p-3 shadow-overlay"
          : undefined
      }
    >
      <div
        className={tone === "status" && message ? undefined : "sr-only"}
        role="status"
      >
        {tone === "status" ? message : null}
      </div>
      <div
        className={tone === "error" && message ? undefined : "sr-only"}
        role="alert"
      >
        {tone === "error" && message ? (
          <>
            <strong>Error:</strong> {message}
          </>
        ) : null}
      </div>
      {message && onDismiss && (
        <Button variant="secondary" onClick={onDismiss}>
          Dismiss
        </Button>
      )}
    </div>
  );
}
