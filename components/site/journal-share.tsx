"use client";

import { useState } from "react";

export function JournalShare({
  title,
  label = "Share this post",
}: {
  title: string;
  label?: string;
}) {
  const [status, setStatus] = useState("");

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setStatus("Link copied.");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus("Copy the page URL from your address bar.");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={share}
        className="rounded-full border border-control-border px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-accent-hover hover:text-on-accent"
      >
        {label}
      </button>
      <span role="status" className="text-xs text-muted">
        {status}
      </span>
    </div>
  );
}
