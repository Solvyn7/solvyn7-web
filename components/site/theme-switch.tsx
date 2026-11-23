"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Button } from "../ui/button";

const storageKey = "solvyn7-theme";
const darkQuery = "(prefers-color-scheme: dark)";

function subscribe(onChange: () => void) {
  const media = matchMedia(darkQuery);
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });
  media.addEventListener("change", onChange);

  return () => {
    observer.disconnect();
    media.removeEventListener("change", onChange);
  };
}

function isDark() {
  const theme = document.documentElement.dataset.theme;
  return theme ? theme === "dark" : matchMedia(darkQuery).matches;
}

export function ThemeSwitch() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === "light" || saved === "dark")
        document.documentElement.dataset.theme = saved;
    } catch {
      // System preference still applies when storage is unavailable.
    }
  }, []);

  function toggle() {
    const theme = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // The current page can still use the selected theme.
    }
  }

  return (
    <Button variant="secondary" aria-pressed={dark} onClick={toggle}>
      Dark mode
    </Button>
  );
}
