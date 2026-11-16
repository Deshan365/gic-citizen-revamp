"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Dialog } from "@base-ui/react/dialog"
import { Menu } from "@base-ui/react/menu"
import {
  Building2Icon,
  CheckIcon,
  ChevronDownIcon,
  CompassIcon,
  FileTextIcon,
  GlobeIcon,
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
 * One bar for every page, the assistant and the browse side alike. Left: who
 * this is. Centre: the four sections, on the screen's centre line. Right: the
 * page's own action (New chat), Search, then the language and light or dark
 * on a wide screen. Below that width the sections, languages and theme fold
 * into one Menu; on a phone the bar is only the crest, New chat and Menu.
 * The bar reaches the window's edges up to 1440 px, then stays centred, so
 * on a very wide screen the controls never drift to the far corners. It is
 * its own view-transition layer, so it holds still while the page moves
 * between landing and chat.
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
      {/* Three columns: the outer two share what is left equally, so the
          sections sit on the screen's centre line; when one side needs more
          room (a long name, a long New chat), the sections give way rather
          than run under it. */}
      <div className="mx-auto grid h-16 max-w-[90rem] grid-cols-[minmax(max-content,1fr)_auto_minmax(max-content,1fr)] items-center gap-x-4 px-4 sm:px-6 lg:px-8">
        <div className="col-start-1 flex items-center gap-2.5">
          <Link
            href={`/${lang}`}
            aria-label={`${t.site.name}, ${t.site.country}`}
            className={cn(
              "flex min-h-11 min-w-11 items-center gap-3 rounded-full",
              FOCUS
            )}
          >
            {/* The national emblem; decorative here, the link carries the name. */}
            {/* eslint-disable-next-line @next/next/no-img-element -- a static SVG needs no optimisation */}
            <img src="/emblem.svg" alt="" width={28} height={40} className="h-10 w-auto shrink-0" />
            <span
              className="truncate text-[0.9375rem] font-medium tracking-tight"
              aria-hidden="true"
            >
              {/* The full name needs room. It shows whenever the sections
                  are not beside it, and again once the screen is wide. */}
              <span className="md:hidden lg:inline xl:hidden">
                {t.site.short}
              </span>
              <span className="hidden md:inline lg:hidden xl:inline">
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
        </div>
        <SectionNav />
        <div className="col-start-3 flex items-center justify-self-end gap-1">
          {/* A page action leads the controls. They are packed to the end,
              so nothing else moves when it comes and goes. */}
          <div id={HEADER_ACTIONS_ID} className="flex items-center empty:hidden" />
          <SearchLink />
          <LanguageMenu />
          <ThemeButton />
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
      className="col-start-2 hidden lg:block"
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
                  "inline-flex h-11 items-center rounded-full px-2 text-sm text-muted-foreground xl:px-2.5 transition-colors duration-150 ease-out hover:text-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground",
                  FOCUS
                )}
              >
                {/* The current section is medium weight. A hidden medium copy
                    of every label holds that width all the time, so the row
                    never shifts when the current section changes. */}
                <span className="inline-grid justify-items-center">
                  <span className="col-start-1 row-start-1">{s.label}</span>
                  <span
                    aria-hidden="true"
                    className="invisible col-start-1 row-start-1 font-medium"
                  >
                    {s.label}
                  </span>
                </span>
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
 * The languages on a wide screen. Each is written in its own script, so a
 * reader finds theirs whatever language the page is in now. A link per
 * language, because a language is a different address.
 */
function LanguageMenu() {
  const lang = useLang()
  const t = useT()
  const pathFor = usePathFor()
  return (
    <Menu.Root modal={false}>
      <Menu.Trigger
        aria-label={`${t.site.language}: ${LANG_LABEL[lang]}`}
        className={cn(
          "inline-flex h-11 items-center gap-1 rounded-full ps-3 pe-2.5 text-sm xl:gap-1.5 text-foreground transition-[background-color,scale] duration-150 ease-out hover:bg-accent active:scale-[0.96] data-[popup-open]:bg-accent max-lg:hidden",
          FOCUS
        )}
      >
        <GlobeIcon className="size-[1.125rem]" strokeWidth={1.75} aria-hidden="true" />
        {/* The name waits for a wide screen, so the sections keep the
            centre in every language; the globe and the button's name still
            say what it is. */}
        <span lang={lang} className="hidden xl:inline">
          {LANG_LABEL[lang]}
        </span>
        <ChevronDownIcon
          className="size-4 text-muted-foreground transition-transform duration-150 ease-out [[data-popup-open]>&]:rotate-180"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side="bottom" align="end" sideOffset={6} className="z-50">
          {/* Corners are concentric: 20 px outside, 6 px of padding, 14 px rows. */}
          <Menu.Popup
            className={cn(
              "min-w-44 rounded-[1.25rem] border border-transparent bg-popover p-1.5 text-popover-foreground outline-none",
              "shadow-[0_12px_32px_rgb(40_28_0/0.12),0_2px_6px_rgb(0_0_0/0.06)] dark:shadow-[0_12px_32px_rgb(0_0_0/0.6),0_0_0_1px_rgb(255_255_255/0.08)]",
              "origin-[var(--transform-origin)] transition-[opacity,scale] duration-150 ease-out data-[ending-style]:scale-[0.96] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.96] data-[starting-style]:opacity-0 motion-reduce:data-[ending-style]:scale-100 motion-reduce:data-[starting-style]:scale-100"
            )}
          >
            {LANGS.map((id) => (
              <Menu.LinkItem
                key={id}
                render={<Link href={pathFor(id)} />}
                lang={id}
                hrefLang={id}
                aria-current={id === lang ? "true" : undefined}
                className="flex h-10 items-center justify-between gap-6 rounded-[0.875rem] px-3 text-sm outline-none select-none data-[highlighted]:bg-muted aria-[current=true]:font-medium"
              >
                {LANG_LABEL[id]}
                {id === lang ? (
                  <CheckIcon className="size-4" strokeWidth={2} aria-hidden="true" />
                ) : null}
              </Menu.LinkItem>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

/** Light or dark, one tap, on a wide screen. Below that it lives in the Menu. */
function ThemeButton() {
  const t = useT()
  const { resolvedTheme, setTheme } = useTheme()
  const dark = resolvedTheme === "dark"
  const Icon = dark ? SunIcon : MoonIcon
  return (
    <button
      type="button"
      aria-label={dark ? t.site.toLight : t.site.toDark}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className={cn(ICON_BUTTON, "max-lg:hidden")}
    >
      <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
    </button>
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
        className={cn(ICON_BUTTON, "data-[popup-open]:bg-accent lg:hidden")}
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
