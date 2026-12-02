import { useSyncExternalStore } from "react";

const STORAGE_KEY = "hcode-theme";
const CHANGE_EVENT = "hcode-theme-change";

export type Theme = "light" | "dark" | "paper" | "contrast";

export const THEMES: {
  id: Theme;
  label: string;
  hint: string;
  swatch: [string, string, string];
}[] = [
  {
    id: "light",
    label: "Light",
    hint: "Clean white and blue",
    swatch: ["#f6f7f9", "#ffffff", "#2455c3"],
  },
  {
    id: "dark",
    label: "Dark",
    hint: "Easy on the eyes at night",
    swatch: ["#1a1e25", "#262b34", "#7da2f0"],
  },
  {
    id: "paper",
    label: "Paper",
    hint: "Warm and soft, less glare",
    swatch: ["#f3eedc", "#fbf8ee", "#1f6f6b"],
  },
  {
    id: "contrast",
    label: "High contrast",
    hint: "Black, white and yellow",
    swatch: ["#000000", "#1a1a1a", "#ffe34d"],
  },
];

/** The themes that sit on a dark background (the code editor follows this). */
export function isDarkTheme(theme: Theme): boolean {
  return theme === "dark" || theme === "contrast";
}

function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark" || value === "paper" || value === "contrast";
}

/** Light is the default: :root's own values are the light palette, so no
 * attribute is needed for it. Anything else is a data-theme on <html>. A value
 * saved before the redesign ("light" or "dark") still maps to the theme of the
 * same name. */
export function getTheme(): Theme {
  if (typeof window === "undefined") return "light";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return isTheme(saved) ? saved : "light";
  } catch {
    return "light";
  }
}

export function applyTheme(theme: Theme) {
  if (typeof window === "undefined") return;
  const root = document.documentElement;
  if (theme === "light") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // storage unavailable (private browsing etc.) - theme just won't persist
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** The current theme, kept in step across the page (and across tabs). Renders
 * "light" on the server so the first client render matches the markup. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme, () => "light");
}
