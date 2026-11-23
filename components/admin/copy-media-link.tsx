"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function CopyMediaLink({ id }: { id: string }) {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(
        new URL(`/api/admin/media/${id}`, window.location.origin).href,
      );
      setMessage("Private link copied.");
    } catch {
      setMessage(
        "Couldn’t copy the link. Use the download link to copy it manually.",
      );
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a className="underline" href={`/api/admin/media/${id}`}>
        Download file
      </a>
      <Button variant="secondary" onClick={() => void copy()}>
        Copy private link
      </Button>
      {message && <p role="status">{message}</p>}
      <p className="w-full text-small text-muted">
        Media ID: <code>{id}</code>
      </p>
    </div>
  );
}
