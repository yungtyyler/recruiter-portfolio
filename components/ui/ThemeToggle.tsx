"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="flex size-11 items-center justify-center rounded-full text-secondary-text transition-colors hover:bg-tag-background hover:text-accent"
    >
      <Moon size={20} className="dark:hidden" aria-hidden="true" />

      <Sun size={20} className="hidden dark:block" aria-hidden="true" />
    </button>
  );
};

export default ThemeToggle;
