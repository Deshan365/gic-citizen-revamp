"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Dialog } from "@base-ui/react/dialog"
import {
  LandmarkIcon,
  MenuIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
  XIcon,
} from "lucide-react"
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
 * One quiet bar. Left: who this is, and on wide browse pages the sections.
 * Right: the page's own action (New chat), then the few things worth a
 * permanent place, then one Menu that holds everything else. On a phone the
 * bar is only the crest, New chat and Menu. It is its own view-transition
 * layer, so it holds still while the page moves between landing and chat.
 */
export function SiteHeader() {
  const lang = useLang()
  const t = useT()
  const pathname = usePathname()
  /* The landing and the chat keep their narrow, quiet bar; browse pages get
     the full width and their sections in view. */
  const assistant = pathname === `/${lang}` || pathname === `/${lang}/chat`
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
      <div
        className={cn(
          "mx-auto flex h-16 items-center justify-between gap-3 px-4",
          assistant ? "max-w-[50rem]" : "max-w-6xl sm:px-6"
        )}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <Link
            href={`/${lang}`}
            aria-label={`${t.site.name}, ${t.site.country}`}
            className={cn(
              "flex min-h-11 min-w-11 items-center gap-3 rounded-full",
              FOCUS
            )}
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <LandmarkIcon
                className="size-[1.125rem]"
                strokeWidth={2}
                aria-hidden="true"
              />
            </span>
            <span
              className="truncate text-[0.9375rem] font-medium tracking-tight"
              aria-hidden="true"
            >
              {/* The full name needs room: on browse pages it shares the bar
                  with the sections, so it waits for a wide screen. */}
              <span className={assistant ? "md:hidden" : "xl:hidden"}>
                {t.site.short}
              </span>
              <span
                className={assistant ? "hidden md:inline" : "hidden xl:inline"}
              >
                {t.site.name}
              </span>
            </span>
          </Link>
          <Badge
            variant="outline"
            className="hidden shrink-0 font-normal text-muted-foreground sm:inline-flex"
          >
            {t.site.beta}
          </Badge>
          {assistant ? null : <SectionNav />}
        </div>
        <div className="relative flex shrink-0 items-center gap-1">
          {/* A page action sits just before the controls but out of their
              flow, so nothing shifts when it comes and goes. */}
          <div
            id={HEADER_ACTIONS_ID}
            className="absolute end-full top-1/2 me-1 flex -translate-y-1/2 items-center"
          />
          {assistant ? null : <SearchLink />}
          <LanguageLinks />
          <SiteMenu />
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

function usePathFor() {
  const pathname = usePathname()
  return (next: Lang) => {
    const parts = pathname.split("/")
    parts[1] = next
    return parts.join("/") || `/${next}`
  }
}

/**
 * Wide screens: the three languages as plain links, each in its own script,
 * so a Sinhala or Tamil reader never has to find them inside a menu. The
 * current one is in the text colour; the others are quiet.
 */
function LanguageLinks() {
  const lang = useLang()
  const t = useT()
  const pathFor = usePathFor()
  return (
    <nav aria-label={t.site.language} className="hidden items-center md:flex">
      {LANGS.map((id) => (
        <Link
          key={id}
          href={pathFor(id)}
          lang={id}
          hrefLang={id}
          aria-current={id === lang ? "true" : undefined}
          className={cn(
            "inline-flex h-11 items-center rounded-full px-2.5 text-sm text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground aria-[current=true]:font-medium aria-[current=true]:text-foreground",
            FOCUS
          )}
        >
          {LANG_LABEL[id]}
        </Link>
      ))}
    </nav>
  )
}

export { ICON_BUTTON }

/** The site's sections: the assistant and the three ways to browse. */
function useSections() {
  const lang = useLang()
  const t = useT()
  const b = t.browse.nav
  return [
    {
      href: `/${lang}`,
      label: b.ask,
      match: (p: string) => p === `/${lang}` || p.startsWith(`/${lang}/chat`),
    },
    {
      href: `/${lang}/services`,
      label: b.services,
      match: (p: string) =>
        p.startsWith(`/${lang}/services`) || p.startsWith(`/${lang}/topics`),
    },
    {
      href: `/${lang}/documents`,
      label: b.documents,
      match: (p: string) => p.startsWith(`/${lang}/documents`),
    },
    {
      href: `/${lang}/departments`,
      label: b.departments,
      match: (p: string) => p.startsWith(`/${lang}/departments`),
    },
  ]
}

function SectionNav() {
  const t = useT()
  const pathname = usePathname()
  const sections = useSections()
  return (
    <nav aria-label={t.site.mainNav} className="ms-3 hidden lg:block">
      <ul className="flex items-center">
        {sections.map((s) => {
          const current = s.match(pathname)
          return (
            <li key={s.href}>
              <Link
                href={s.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "inline-flex h-11 items-center rounded-full px-3 text-sm text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground",
                  FOCUS
                )}
              >
                {s.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/** Search keeps a place in the bar on browse pages: it is the main way in. */
function SearchLink() {
  const lang = useLang()
  const t = useT()
  const pathname = usePathname()
  const here = pathname.startsWith(`/${lang}/search`)
  return (
    <Link
      href={`/${lang}/search`}
      aria-label={t.browse.home.searchLabel}
      aria-current={here ? "page" : undefined}
      className={cn(ICON_BUTTON, "aria-[current=page]:bg-muted max-md:hidden")}
    >
      <SearchIcon className="size-5" strokeWidth={1.75} aria-hidden="true" />
    </Link>
  )
}

/**
 * The one menu, after america.gov's: a floating card from the top corner,
 * the page blurred behind it, an appearance switch and a close button on
 * top, the places as large centred links (the current one underlined) and
 * the languages as a quiet row beneath. Every page shows the same menu.
 */
function SiteMenu() {
  const lang = useLang()
  const t = useT()
  const pathname = usePathname()
  const pathFor = usePathFor()
  const sections = useSections()
  const b = t.browse.nav
  const { resolvedTheme, setTheme } = useTheme()
  const dark = resolvedTheme === "dark"
  const [open, setOpen] = React.useState(false)
  const firstLink = React.useRef<HTMLAnchorElement>(null)
  /* A route change closes the menu, so a link always lands on a clear page. */
  const [shown, setShown] = React.useState(pathname)
  if (shown !== pathname) {
    setShown(pathname)
    setOpen(false)
  }
  const places = [
    ...sections,
    {
      href: `/${lang}/search`,
      label: b.search,
      match: (p: string) => p.startsWith(`/${lang}/search`),
    },
  ]
  const big = cn(
    "inline-block rounded-lg px-2 text-[1.75rem] leading-[1.35] font-medium tracking-tight decoration-[max(1.5px,0.06em)] underline-offset-[0.18em] transition-colors duration-150 ease-out hover:underline aria-[current=page]:underline",
    FOCUS
  )
  const small = cn(
    "inline-flex min-h-11 items-center rounded-lg px-2 text-[0.9375rem] text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground aria-[current=true]:font-medium aria-[current=true]:text-foreground",
    FOCUS
  )
  const seg = cn(
    "inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-[background-color,color] duration-150 ease-out hover:text-foreground aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-[0_1px_2px_rgb(0_0_0/0.08),0_0_0_1px_rgb(0_0_0/0.04)] dark:aria-pressed:bg-neutral-700",
    FOCUS
  )

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label={b.menu}
        className={cn(ICON_BUTTON, "data-[popup-open]:bg-accent")}
      >
        <MenuIcon className="size-5" strokeWidth={1.75} aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/10 backdrop-blur-md transition-[opacity,backdrop-filter] duration-200 ease-out data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 dark:bg-black/40" />
        <Dialog.Popup
          initialFocus={firstLink}
          className={cn(
            "fixed inset-x-4 top-4 z-50 flex max-h-[calc(100dvh-2rem)] flex-col overflow-y-auto overscroll-contain rounded-[2rem] border border-transparent bg-popover p-4 text-popover-foreground outline-none sm:start-auto sm:w-[min(27rem,calc(100%-2rem))]",
            "shadow-[0_24px_64px_rgb(0_0_0/0.16),0_2px_8px_rgb(0_0_0/0.06)] dark:shadow-[0_24px_64px_rgb(0_0_0/0.6),0_0_0_1px_rgb(255_255_255/0.08)]",
            /* Grows out of the Menu button's corner. */
            "origin-top-right transition-[opacity,scale] duration-200 ease-[cubic-bezier(0.2,0,0,1)] data-[ending-style]:scale-[0.96] data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[starting-style]:scale-[0.96] data-[starting-style]:opacity-0 motion-reduce:data-[ending-style]:scale-100 motion-reduce:data-[starting-style]:scale-100 rtl:origin-top-left"
          )}
        >
          <Dialog.Title className="sr-only">{b.menu}</Dialog.Title>
          <div className="flex items-center justify-between">
            <div
              role="group"
              aria-label={b.themeLabel}
              className="flex items-center gap-0.5 rounded-full bg-muted p-1"
            >
              <button
                type="button"
                aria-label={b.light}
                aria-pressed={!dark}
                onClick={() => setTheme("light")}
                className={seg}
              >
                <SunIcon
                  className="size-4"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                aria-label={b.dark}
                aria-pressed={dark}
                onClick={() => setTheme("dark")}
                className={seg}
              >
                <MoonIcon
                  className="size-4"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
            </div>
            <Dialog.Close
              aria-label={t.chat.feedback.close}
              className={cn(ICON_BUTTON, "bg-muted hover:bg-accent")}
            >
              <XIcon className="size-5" strokeWidth={1.75} aria-hidden="true" />
            </Dialog.Close>
          </div>

          <nav aria-label={t.site.mainNav} className="pt-6 pb-4">
            {/* Sinhala and Tamil need a smaller size and more room between lines. */}
            <ul
              className={cn(
                "flex flex-col items-center text-center",
                lang !== "en" && "gap-1.5"
              )}
            >
              {places.map((place, i) => (
                <li key={place.href}>
                  <Link
                    ref={i === 0 ? firstLink : undefined}
                    href={place.href}
                    aria-current={place.match(pathname) ? "page" : undefined}
                    className={cn(
                      big,
                      lang !== "en" && "text-2xl leading-normal"
                    )}
                  >
                    {place.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav
            aria-label={t.site.language}
            className="flex flex-wrap justify-center gap-x-2 pt-2"
          >
            {LANGS.map((id) => (
              <Link
                key={id}
                href={pathFor(id)}
                lang={id}
                hrefLang={id}
                aria-current={id === lang ? "true" : undefined}
                className={small}
              >
                {LANG_LABEL[id]}
              </Link>
            ))}
          </nav>
          <div className="flex justify-center pb-1">
            <Link href={`/${lang}/about`} className={small}>
              {t.nav.about}
            </Link>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
