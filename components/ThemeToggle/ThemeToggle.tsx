"use client"
import { useTheme } from "@teispace/next-themes"
import { useTranslations } from "next-intl"
import { useSyncExternalStore } from "react"
import { BsMoon, BsSun } from "react-icons/bs"

const subscribeNever = () => () => {}

export function ThemeToggle() {
  const translate = useTranslations("Header")
  const { resolvedTheme, setTheme } = useTheme()
  // Avoids the next-themes hydration-mismatch flicker without a useEffect+setState
  // render pass: useSyncExternalStore returns the server snapshot (false) during SSR
  // and the initial client render, then the client snapshot (true) once hydrated.
  const mounted = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false
  )

  if (!mounted) {
    // Return a placeholder with the same dimensions to avoid layout shift
    return (
      <button
        className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
        aria-label={translate("themeLoading")}
        disabled
      >
        <div className="size-8 animate-pulse rounded-full bg-gray-300" />
      </button>
    )
  }

  const isDark = resolvedTheme === "dark"
  // The label names the action ("Switch to light theme"), so it is never ambiguous whether
  // a generic "Toggle theme" is currently on or off.
  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
      aria-label={translate(isDark ? "themeToLight" : "themeToDark")}
    >
      {isDark ? <BsSun aria-hidden className="size-8" /> : <BsMoon aria-hidden className="size-8" />}
    </button>
  )
}
