"use client";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <IconButton
      label="Wissel tussen licht en donker thema"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Sun
        className="light:hidden"
        size={20}
        strokeWidth={1.8}
        aria-hidden="true"
      />
      <Moon
        className="dark:hidden"
        size={20}
        strokeWidth={1.8}
        aria-hidden="true"
      />
    </IconButton>
  );
}
