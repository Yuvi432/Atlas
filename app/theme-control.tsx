"use client";

import { useEffect, useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY, type ThemePreference } from "@/lib/theme";

const OPTIONS: ThemePreference[] = ["system", "light", "dark"];
const listeners = new Set<() => void>();
const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");

function readPreference(): ThemePreference {
  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  return stored === "light" || stored === "dark" ? stored : "system";
}

function apply(preference: ThemePreference) {
  const dark =
    preference === "dark" || (preference === "system" && darkQuery().matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

function setPreference(preference: ThemePreference) {
  if (preference === "system") localStorage.removeItem(THEME_STORAGE_KEY);
  else localStorage.setItem(THEME_STORAGE_KEY, preference);
  apply(preference);
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

export function ThemeControl() {
  // Server snapshot is null: the preference only exists in the browser, so
  // nothing is marked active until after hydration.
  const preference = useSyncExternalStore(subscribe, readPreference, () => null);

  // In "system" mode, follow OS changes live.
  useEffect(() => {
    if (preference !== "system") return;
    const query = darkQuery();
    const onChange = () => apply("system");
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [preference]);

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="flex h-6 items-center rounded border border-line text-[11px]"
    >
      {OPTIONS.map((option) => (
        <button
          key={option}
          type="button"
          role="radio"
          aria-checked={preference === option}
          onClick={() => setPreference(option)}
          className="h-full px-2 text-ink-muted capitalize first:rounded-l last:rounded-r hover:text-ink aria-checked:bg-raised aria-checked:text-ink"
        >
          {option}
        </button>
      ))}
    </div>
  );
}
