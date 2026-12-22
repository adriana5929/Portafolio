"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/locale";

function subscribe(callback: () => void) {
  window.addEventListener("portfolio-theme-change", callback);
  return () => window.removeEventListener("portfolio-theme-change", callback);
}
function getTheme() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}
function getServerTheme() { return "dark"; }

export function ThemeToggle({ locale = "es" }: { locale?: Locale }) {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const label = locale === "es" ? (theme === "dark" ? "Activar modo claro" : "Activar modo oscuro") : (theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  function toggleTheme() {
    const next = getTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("portfolio-theme", next); } catch { /* Storage may be unavailable. */ }
    window.dispatchEvent(new Event("portfolio-theme-change"));
  }
  return (
    <button type="button" className="theme-button" onClick={toggleTheme}
      aria-label={label}
      title={label}>
      {theme === "dark" ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
    </button>
  );
}