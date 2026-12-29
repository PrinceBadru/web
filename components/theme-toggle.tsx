"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const saved = localStorage.getItem("flowdesk-theme") as Theme | null;
    const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const initial = saved ?? preferred;
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  function toggle() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("flowdesk-theme", next);
  }

  return (
    <button className={compact ? "theme-toggle compact" : "theme-toggle"} onClick={toggle} type="button" aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>
      <span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span>
      {!compact && <b>{theme === "light" ? "Dark" : "Light"}</b>}
    </button>
  );
}
