"use client"

/**
 * Light or dark, chosen by the citizen and remembered; the system setting is
 * not followed, so everyone starts in light. The class is set before first
 * paint by THEME_SCRIPT in the root layout's <head> (server-rendered, so it
 * runs once and React never re-renders a <script>). This replaces
 * next-themes, whose script rendered from a client component and made
 * React 19 warn.
 */

import * as React from "react"

export type Theme = "light" | "dark"

const KEY = "theme"

/** Runs in <head> before the body paints: no flash for people who chose dark. */
export const THEME_SCRIPT = `try{if(localStorage.getItem("${KEY}")==="dark")document.documentElement.classList.add("dark")}catch(e){}`

type Value = { resolvedTheme: Theme; setTheme: (theme: Theme) => void }

const ThemeContext = React.createContext<Value>({ resolvedTheme: "light", setTheme: () => {} })

/* The class on <html> is the source of truth; React subscribes to it. */
function subscribe(notify: () => void) {
  const observer = new MutationObserver(notify)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
  return () => observer.disconnect()
}
const read = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light")

/**
 * Switch with every transition paused, so the colours change at once instead
 * of each one easing on its own; transitions come back after the next frame.
 */
function apply(theme: Theme) {
  const pause = document.createElement("style")
  pause.textContent = "*,*::before,*::after{transition:none!important}"
  document.head.appendChild(pause)
  document.documentElement.classList.toggle("dark", theme === "dark")
  document.documentElement.style.colorScheme = theme
  void window.getComputedStyle(document.body).opacity
  requestAnimationFrame(() => requestAnimationFrame(() => pause.remove()))
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const resolvedTheme = React.useSyncExternalStore(subscribe, read, () => "light" as Theme)
  const setTheme = React.useCallback((theme: Theme) => {
    try {
      localStorage.setItem(KEY, theme)
    } catch {
      /* storage can be blocked: the choice lasts for this page */
    }
    apply(theme)
  }, [])
  const value = React.useMemo(() => ({ resolvedTheme, setTheme }), [resolvedTheme, setTheme])
  return <ThemeContext value={value}>{children}</ThemeContext>
}

export function useTheme() {
  return React.useContext(ThemeContext)
}
