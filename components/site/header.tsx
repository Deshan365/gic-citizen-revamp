"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "@base-ui/react/menu"
import { CheckIcon, ChevronDownIcon, GlobeIcon, LandmarkIcon, MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"

import { cn } from "@/lib/utils"
import { LANGS, LANG_LABEL, type Lang } from "@/lib/i18n"
import { useLang, useT } from "@/components/gic/lang-context"
import { Badge } from "@/components/ui/badge"

const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

/** Where a page can put its own header action, such as New chat. */
export const HEADER_ACTIONS_ID = "gic-header-actions"

/**
 * One quiet bar: who this is on the left, then the page's own action, theme
 * and language on the right. It is its own view-transition layer, so it holds
 * still while the page moves between landing and chat.
 */
export function SiteHeader() {
  const lang = useLang()
  const t = useT()
  return (
    <header
      data-print="hide"
      style={{ viewTransitionName: "gic-header" }}
      className="sticky top-0 z-40 bg-background/85 backdrop-blur-md"
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-card focus:px-4 focus:py-3 focus:text-foreground"
      >
        {t.site.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-[50rem] items-center justify-between gap-2 px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link
            href={`/${lang}`}
            aria-label={`${t.site.name}, ${t.site.country}`}
            className={cn("flex min-h-11 min-w-11 items-center gap-3 rounded-full", FOCUS)}
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <LandmarkIcon className="size-[1.125rem]" strokeWidth={2} aria-hidden="true" />
            </span>
            <span className="truncate text-[0.9375rem] font-medium tracking-tight" aria-hidden="true">
              <span className="md:hidden">{t.site.short}</span>
              <span className="hidden md:inline">{t.site.name}</span>
            </span>
          </Link>
          <Badge
            variant="outline"
            className="hidden shrink-0 font-normal text-muted-foreground min-[25rem]:inline-flex"
          >
            {t.site.beta}
          </Badge>
        </div>
        <div className="relative flex shrink-0 items-center gap-0.5">
          {/* A page action sits just before the theme and language controls but
              out of their flow, so those never shift when it comes and goes. */}
          <div
            id={HEADER_ACTIONS_ID}
            className="absolute end-full top-1/2 me-1 flex -translate-y-1/2 items-center"
          />
          <ThemeToggle />
          <LanguageSwitch />
          <LanguageMenu />
        </div>
      </div>
    </header>
  )
}

/* Icon buttons in the bar share one shape: a 44 px circle, a quiet hover. */
const ICON_BUTTON = cn(
  "inline-flex size-11 items-center justify-center rounded-full text-foreground transition-[background-color,scale] duration-150 ease-out hover:bg-accent active:scale-[0.96]",
  FOCUS
)

function ThemeToggle() {
  const t = useT()
  const { resolvedTheme, setTheme } = useTheme()
  /* False on the server and during hydration, true after: the stored theme
     is only known in the browser. */
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
  const dark = !mounted || resolvedTheme === "dark"
  return (
    <button
      type="button"
      aria-label={dark ? t.site.toLight : t.site.toDark}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className={ICON_BUTTON}
    >
      {dark ? <SunIcon className="size-5" /> : <MoonIcon className="size-5" />}
    </button>
  )
}

function usePathFor() {
  const pathname = usePathname()
  return (next: Lang) => {
    const parts = pathname.split("/")
    parts[1] = next
    return parts.join("/") || `/${next}`
  }
}

/**
 * Wide screens: the three languages side by side, each in its own script and
 * with its own lang. They are links, because choosing one goes to the same
 * page in that language. The current one sits raised in the track.
 */
function LanguageSwitch() {
  const lang = useLang()
  const t = useT()
  const pathFor = usePathFor()
  return (
    <nav
      aria-label={t.site.language}
      className="ms-1.5 hidden items-center gap-0.5 rounded-full bg-muted p-1 sm:flex"
    >
      {LANGS.map((id) => (
        <Link
          key={id}
          href={pathFor(id)}
          lang={id}
          hrefLang={id}
          aria-current={id === lang ? "true" : undefined}
          className={cn(
            "inline-flex h-9 items-center rounded-full px-3.5 text-sm font-medium text-muted-foreground transition-[background-color,color] duration-150 ease-out hover:text-foreground aria-[current=true]:bg-card aria-[current=true]:text-foreground aria-[current=true]:shadow-[0_1px_2px_rgb(0_0_0/0.08),0_0_0_1px_rgb(0_0_0/0.04)] dark:aria-[current=true]:bg-neutral-700 dark:aria-[current=true]:shadow-none",
            /* The track is 44 px tall; each pill is the whole track's height to tap. */
            "relative after:absolute after:inset-x-0 after:-inset-y-1 after:content-['']",
            FOCUS
          )}
        >
          {LANG_LABEL[id]}
        </Link>
      ))}
    </nav>
  )
}

/** Small screens: the same three links behind one button. */
function LanguageMenu() {
  const lang = useLang()
  const t = useT()
  const pathFor = usePathFor()
  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={`${t.site.language}: ${LANG_LABEL[lang]}`}
        className={cn(
          "ms-0.5 inline-flex h-11 items-center gap-1.5 rounded-full bg-muted ps-3 pe-2.5 text-sm font-medium text-foreground transition-[background-color,scale] duration-150 ease-out hover:bg-accent active:scale-[0.96] data-[popup-open]:bg-accent sm:hidden",
          FOCUS
        )}
      >
        <GlobeIcon className="size-4 text-muted-foreground" aria-hidden="true" />
        <span lang={lang}>{LANG_LABEL[lang]}</span>
        <ChevronDownIcon
          className="size-4 text-muted-foreground transition-transform duration-150 ease-out in-data-[popup-open]:rotate-180"
          aria-hidden="true"
        />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side="bottom" align="end" sideOffset={8} className="z-50">
          <Menu.Popup
            className="min-w-44 origin-[var(--transform-origin)] rounded-2xl border border-transparent bg-popover p-1.5 text-popover-foreground shadow-[0_8px_24px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.08),0_0_0_1px_rgb(0_0_0/0.06)] outline-none transition-[opacity,scale] duration-150 ease-out data-[ending-style]:scale-[0.96] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.96] data-[starting-style]:opacity-0 motion-reduce:data-[ending-style]:scale-100 motion-reduce:data-[starting-style]:scale-100 dark:shadow-[0_8px_24px_rgb(0_0_0/0.5),0_0_0_1px_rgb(255_255_255/0.08)]"
          >
            {LANGS.map((id) => (
              <Menu.LinkItem
                key={id}
                lang={id}
                hrefLang={id}
                aria-current={id === lang ? "true" : undefined}
                render={<Link href={pathFor(id)} />}
                className="flex h-11 items-center justify-between gap-6 rounded-xl px-3 text-[0.9375rem] outline-none data-[highlighted]:bg-accent"
              >
                {LANG_LABEL[id]}
                {id === lang ? <CheckIcon className="size-4" aria-hidden="true" /> : null}
              </Menu.LinkItem>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

export { ICON_BUTTON }
