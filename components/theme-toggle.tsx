"use client"

import { Sun, Moon } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { useEffect, useState } from "react"

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return (
      <div className="h-9 w-9 rounded-full border border-border bg-secondary/50" />
    )
  }

  const isDark = resolvedTheme === "dark"

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative h-9 w-9 rounded-full border border-border bg-secondary/50 flex items-center justify-center hover:border-primary/40 hover:bg-primary/10 transition-all duration-300 group"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <Sun
        className={`h-4 w-4 absolute transition-all duration-500 ${
          !isDark
            ? "opacity-100 rotate-0 scale-100 text-foreground"
            : "opacity-0 rotate-90 scale-0 text-foreground"
        }`}
      />
      <Moon
        className={`h-4 w-4 absolute transition-all duration-500 ${
          isDark
            ? "opacity-100 rotate-0 scale-100 text-foreground"
            : "opacity-0 -rotate-90 scale-0 text-foreground"
        }`}
      />
    </button>
  )
}
