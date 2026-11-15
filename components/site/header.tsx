"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Dialog } from "@base-ui/react/dialog"
import {
  Building2Icon,
  CompassIcon,
  FileTextIcon,
  LandmarkIcon,
  MenuIcon,
  MoonIcon,
  SearchIcon,
  SparklesIcon,
  SunIcon,
  XIcon,
} from "lucide-react"
import { useTheme } from "@/components/theme-provider"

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
          "relative mx-auto flex h-16 items-center justify-between gap-3 px-4",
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
    <nav
      aria-label={t.site.mainNav}
      /* On the centre line of the screen, whatever the brand and actions weigh. */
      className="absolute start-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block rtl:translate-x-1/2"
    >
      <ul className="flex items-center">
        {sections.map((s) => {
          const current = s.match(pathname)
          return (
            <li key={s.href}>
              <Link
                href={s.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "inline-flex h-11 items-center rounded-full px-2.5 text-sm text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground",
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
 * The one menu: a card that drops from the bar. Search first, because it is
 * the main way in; then the places as rows that say what each holds; then a
 * band with the language and light or dark. Corners are concentric: the card
 * is 28 px with 8 px of padding, so everything inside it is 20 px.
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
  const icons = [SparklesIcon, CompassIcon, FileTextIcon, Building2Icon]
  const descs = [
    b.desc.ask,
    b.desc.services,
    b.desc.documents,
    b.desc.departments,
  ]

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label={b.menu}
        className={cn(ICON_BUTTON, "data-[popup-open]:bg-accent")}
      >
        <MenuIcon className="size-5" strokeWidth={1.75} aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-neutral-950/15 transition-opacity duration-200 ease-out data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 dark:bg-black/50" />
        <Dialog.Popup
          initialFocus={firstLink}
          className={cn(
            "fixed inset-x-3 top-3 z-50 flex max-h-[calc(100dvh-1.5rem)] flex-col gap-1 overflow-y-auto overscroll-contain rounded-[1.75rem] border border-transparent bg-popover p-2 text-popover-foreground outline-none sm:start-auto sm:end-3 sm:w-[24rem]",
            "shadow-[0_16px_48px_rgb(40_28_0/0.14),0_2px_6px_rgb(0_0_0/0.06)] dark:shadow-[0_16px_48px_rgb(0_0_0/0.6),0_0_0_1px_rgb(255_255_255/0.08)]",
            /* Drops a little from the bar; under reduced motion it only fades. */
            "origin-top transition-[opacity,translate,scale] duration-200 ease-[cubic-bezier(0.2,0,0,1)] data-[ending-style]:-translate-y-2 data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[starting-style]:-translate-y-2 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 motion-reduce:data-[ending-style]:translate-y-0 motion-reduce:data-[ending-style]:scale-100 motion-reduce:data-[starting-style]:translate-y-0 motion-reduce:data-[starting-style]:scale-100"
          )}
        >
          <Dialog.Title className="sr-only">{b.menu}</Dialog.Title>

          {/* Search, with the way out beside it. */}
          <div className="flex items-center gap-1.5">
            <form
              role="search"
              action={`/${lang}/search`}
              className="min-w-0 flex-1"
            >
              <label htmlFor="menu-search" className="sr-only">
                {t.browse.home.searchLabel}
              </label>
              <div className="flex h-12 items-center gap-2.5 rounded-[1.25rem] bg-muted ps-4 pe-2 transition-[box-shadow] duration-150 focus-within:shadow-[0_0_0_1.5px_var(--ring)]">
                <SearchIcon
                  className="size-[1.125rem] shrink-0 text-muted-foreground"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <input
                  id="menu-search"
                  name="q"
                  type="search"
                  autoComplete="off"
                  placeholder={b.search}
                  className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
                />
              </div>
            </form>
            <Dialog.Close
              aria-label={t.chat.feedback.close}
              className={ICON_BUTTON}
            >
              <XIcon className="size-5" strokeWidth={1.75} aria-hidden="true" />
            </Dialog.Close>
          </div>

          {/* The places, each saying what it holds. */}
          <nav aria-label={t.site.mainNav}>
            <ul className="flex flex-col">
              {sections.map((s, i) => {
                const Icon = icons[i]
                const current = s.match(pathname)
                return (
                  <li key={s.href}>
                    <Link
                      ref={i === 0 ? firstLink : undefined}
                      href={s.href}
                      aria-current={current ? "page" : undefined}
                      className={cn(
                        "group flex items-center gap-3 rounded-[1.25rem] p-2.5 transition-colors duration-150 ease-out hover:bg-muted aria-[current=page]:bg-muted",
                        FOCUS,
                        "focus-visible:outline-offset-0"
                      )}
                    >
                      <span
                        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground transition-colors duration-150 group-hover:bg-card group-aria-[current=page]:bg-primary group-aria-[current=page]:text-primary-foreground"
                        aria-hidden="true"
                      >
                        <Icon className="size-[1.125rem]" strokeWidth={1.75} />
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="font-medium">{s.label}</span>
                        <span className="text-sm text-pretty text-muted-foreground">
                          {descs[i]}
                        </span>
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Settings: language and light or dark, in one quiet band. */}
          <div className="mt-1 flex items-center justify-between gap-2 rounded-[1.25rem] bg-muted p-1.5">
            <nav
              aria-label={t.site.language}
              className="flex min-w-0 flex-1 gap-0.5"
            >
              {LANGS.map((id) => (
                <Link
                  key={id}
                  href={pathFor(id)}
                  lang={id}
                  hrefLang={id}
                  aria-current={id === lang ? "true" : undefined}
                  className={cn(
                    "inline-flex h-10 min-w-0 flex-1 items-center justify-center rounded-[0.875rem] px-2 text-sm text-muted-foreground transition-[background-color,color] duration-150 ease-out hover:text-foreground aria-[current=true]:bg-card aria-[current=true]:font-medium aria-[current=true]:text-foreground aria-[current=true]:shadow-[0_1px_2px_rgb(0_0_0/0.08),0_0_0_1px_rgb(0_0_0/0.04)] dark:aria-[current=true]:bg-neutral-700 dark:aria-[current=true]:shadow-none",
                    FOCUS
                  )}
                >
                  {LANG_LABEL[id]}
                </Link>
              ))}
            </nav>
            <button
              type="button"
              aria-label={dark ? t.site.toLight : t.site.toDark}
              onClick={() => setTheme(dark ? "light" : "dark")}
              className={cn(
                "inline-flex size-10 shrink-0 items-center justify-center rounded-[0.875rem] text-foreground transition-[background-color,scale] duration-150 ease-out hover:bg-card active:scale-[0.96]",
                FOCUS
              )}
            >
              {dark ? (
                <SunIcon
                  className="size-[1.125rem]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              ) : (
                <MoonIcon
                  className="size-[1.125rem]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
