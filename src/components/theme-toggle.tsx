"use client";

import * as React from "react";
import { useTheme } from "next-themes";

import { cn } from "@/lib/cn";

type ThemeToggleProps = {
  className?: string;
};

/**
 * Small toggle to switch between light and dark themes.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  const current = mounted ? (theme === "system" ? resolvedTheme : theme) : "light";
  const isDark = current === "dark";

  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/80 px-3 py-2 text-sm font-medium text-neutral-900 shadow-sm backdrop-blur transition hover:bg-white dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-50 dark:hover:bg-neutral-900",
        className,
      )}
      aria-label="Переключить тему"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <span className="text-base leading-none" aria-hidden="true">
        {isDark ? "🌙" : "☀️"}
      </span>
      <span className="hidden sm:inline">{isDark ? "Тёмная" : "Светлая"}</span>
    </button>
  );
}

