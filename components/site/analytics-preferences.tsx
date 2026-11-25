"use client";

import { Analytics } from "@vercel/analytics/next";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";

const key = "solvyn7-analytics";
const event = "solvyn7-analytics-change";
type Preference = "granted" | "denied";
let temporaryPreference: Preference | undefined;

function getPreference() {
  if (temporaryPreference) return temporaryPreference;
  try {
    const raw = localStorage.getItem(key);
    if (raw === "granted" || raw === "denied") return raw;
  } catch {
    // A preference can still be honored for this page.
  }
  return undefined;
}

function subscribe(listener: () => void) {
  function syncStorage(change: StorageEvent) {
    if (change.key === key || change.key === null) {
      temporaryPreference = undefined;
      listener();
    }
  }
  window.addEventListener(event, listener);
  window.addEventListener("storage", syncStorage);
  return () => {
    window.removeEventListener(event, listener);
    window.removeEventListener("storage", syncStorage);
  };
}

export function hasAnalyticsConsent() {
  return getPreference() === "granted";
}

export function AnalyticsPreferences() {
  const preference = useSyncExternalStore(
    subscribe,
    getPreference,
    () => undefined,
  );
  const [reviewing, setReviewing] = useState(false);
  const path = usePathname();

  function choose(choice: Preference) {
    temporaryPreference = choice;
    try {
      localStorage.setItem(key, choice);
    } catch {
      // Do not load optional analytics unless the visitor explicitly accepts.
    }
    window.dispatchEvent(new Event(event));
    setReviewing(false);
  }

  if (path.startsWith("/newsletter/")) return null;

  return (
    <div className="border-t border-border bg-background px-gutter py-4">
      <div className="mx-auto max-w-7xl">
        {preference && !reviewing ? (
          <Button variant="secondary" onClick={() => setReviewing(true)}>
            Analytics preferences
          </Button>
        ) : (
          <div
            aria-label="Analytics preferences"
            role="region"
            className="flex flex-wrap items-center justify-between gap-4"
          >
            <p className="max-w-reading text-small">
              Allow optional analytics to help us understand which pages are
              useful. You can change your choice here anytime.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => choose("denied")}>
                Reject analytics
              </Button>
              <Button variant="accent" onClick={() => choose("granted")}>Allow analytics</Button>
            </div>
          </div>
        )}
      </div>
      {preference === "granted" && (
        <Analytics
          beforeSend={(data) => {
            if (getPreference() !== "granted") return null;
            const url = new URL(data.url, window.location.origin);
            if (url.pathname.startsWith("/newsletter/")) return null;
            url.search = "";
            url.hash = "";
            return { ...data, url: url.href };
          }}
        />
      )}
    </div>
  );
}
