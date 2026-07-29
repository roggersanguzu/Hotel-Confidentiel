"use client";

import { Moon, Sun } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function AppThemeControl() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => {
    const saved = localStorage.getItem("hlc-theme");
    const next = saved === "dark" || (!saved && matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
    // Restore the persisted visual preference after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(next);
    document.documentElement.dataset.theme = next;
  }, []);
  function toggle() {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.classList.add("theme-changing");
    window.setTimeout(() => {
      setTheme(next); localStorage.setItem("hlc-theme", next); document.documentElement.dataset.theme = next;
      window.setTimeout(() => document.documentElement.classList.remove("theme-changing"), 320);
    }, 90);
  }
  if (!pathname.startsWith("/dashboard")) return null;
  return <button className="app-theme-control dashboard-theme-control" onClick={toggle} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`} title={`${theme === "light" ? "Dark" : "Light"} mode`}>{theme === "light" ? <Moon /> : <Sun />}<span>{theme === "light" ? "Dark" : "Light"} mode</span></button>;
}
