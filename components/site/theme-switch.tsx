"use client";

import { useEffect, useSyncExternalStore } from "react";

const storageKey = "solvyn7-theme";
const themes = [
  {
    value: "light",
    label: "Light mode",
    path: "M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  },
  {
    value: "system",
    label: "System theme",
    path: "M4 5h16v11H4zM8 20h8m-4-4v4",
  },
  {
    value: "dark",
    label: "Dark mode",
    path: "M20.5 14A8.6 8.6 0 0 1 10 3.5 8.7 8.7 0 1 0 20.5 14Z",
  },
] as const;

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function currentTheme() {
  return document.documentElement.dataset.theme ?? "system";
}

export function ThemeSwitch() {
  const selected = useSyncExternalStore(
    subscribe,
    currentTheme,
    () => "system",
  );

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === "light" || saved === "dark")
        document.documentElement.dataset.theme = saved;
    } catch {
      // CSS applies the system preference independently of storage.
    }
  }, []);

  function selectTheme(theme: (typeof themes)[number]["value"]) {
    if (theme === "system")
      document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // The selected theme still applies to this page.
    }
  }

  return (
    <div
      role="group"
      aria-label="Appearance"
      className="flex items-center justify-between gap-3 border-t border-border pt-4"
    >
      <span className="text-small font-semibold">Appearance</span>
      <div className="flex rounded-full border border-border p-1">
        {themes.map(({ value, label, path }) => (
          <button
            key={value}
            type="button"
            title={label}
            aria-label={label}
            aria-pressed={selected === value}
            onClick={() => selectTheme(value)}
            className="grid size-9 place-items-center rounded-full border border-transparent bg-transparent text-foreground transition-colors hover:bg-accent-hover hover:text-on-accent aria-pressed:border-control-border"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-[18px]"
            >
              <path d={path} />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
