import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="relative inline-flex h-7 w-12 items-center rounded-full border border-border bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span
        className={`absolute left-1 inline-flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform ${
          theme === "light" ? "translate-x-5" : "translate-x-0"
        }`}
      >
        {theme === "dark" ? (
          <Moon className="size-3" aria-hidden="true" />
        ) : (
          <Sun className="size-3" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}
