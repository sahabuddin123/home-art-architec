"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle({ label }: { label?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={label || (isDark ? "Switch to light mode" : "Switch to dark mode")}
      className="inline-flex size-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-card text-foreground shadow-2xs transition-all duration-150 hover:border-primary hover:text-primary active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-10"
    >
      {mounted ? (
        isDark ? (
          <Sun className="size-4 text-amber-400" />
        ) : (
          <Moon className="size-4 text-slate-700" />
        )
      ) : (
        <span className="size-4 rounded-full bg-muted" />
      )}
    </button>
  );
}
