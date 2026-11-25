"use client";

import { useState } from "react";
import { accentActionLink, actionLink, secondaryActionLink } from "./content-layout";

export function BookingCalendar({
  href,
  embedUrl,
}: {
  href: string;
  embedUrl?: string;
}) {
  const [expanded, setExpanded] = useState(false);

  if (!embedUrl)
    return (
      <a href={href} className={actionLink}>
        View Google Calendar availability ↗
      </a>
    );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className={accentActionLink}
          aria-expanded={expanded}
          aria-controls="appointment-calendar"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Hide calendar" : "Show available times"}
        </button>
        <a href={href} className={secondaryActionLink}>
          Open in Google Calendar ↗
        </a>
      </div>
      <div id="appointment-calendar" hidden={!expanded}>
        {expanded && (
          <iframe
            src={embedUrl}
            title="SOLVYN7 intro call availability"
            className="h-[38rem] w-full rounded-xl border border-border bg-white"
          />
        )}
      </div>
    </div>
  );
}
