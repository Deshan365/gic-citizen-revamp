"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "@base-ui/react/menu"
import {
  CheckIcon,
  ChevronDownIcon,
  GlobeIcon,
  LandmarkIcon,
  LayoutGridIcon,
  MenuIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
} from "lucide-react"
import { useTheme } from "next-themes"

import { cn } from "@/lib/utils"
import { LANGS, LANG_LABEL, type Lang } from "@/lib/i18n"
import { useLang, useT } from "@/components/gic/lang-context"
import { Badge } from "@/components/ui/badge"

const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

/* Short language codes for the narrowest phones, each in its own script. */
const LANG_SHORT: Record<Lang, string> = { en: "EN", si: "සිං", ta: "த" }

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
          "mx-auto flex h-16 items-center justify-between gap-2 px-4",
          assistant ? "max-w-[50rem]" : "max-w-6xl sm:px-6"
        )}
      >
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
              {/* Browse pages share the bar with their sections, so a long
                  Sinhala or Tamil name waits for a wide screen. */}
              <span className={assistant ? "md:hidden" : lang === "en" ? "max-[400px]:hidden lg:hidden" : "max-[400px]:hidden 2xl:hidden"}>
                {t.site.short}
              </span>
              <span className={assistant ? "hidden md:inline" : lang === "en" ? "hidden lg:inline" : "hidden 2xl:inline"}>
                {t.site.name}
              </span>
            </span>
          </Link>
          <Badge
            variant="outline"
            className="hidden shrink-0 font-normal text-muted-foreground min-[25rem]:inline-flex"
          >
            {t.site.beta}
          </Badge>
          {assistant ? null : <SectionNav />}
        </div>
        <div className="relative flex shrink-0 items-center gap-0.5">
          {/* A page action sits just before the theme and language controls but
              out of their flow, so those never shift when it comes and goes. */}
          <div
            id={HEADER_ACTIONS_ID}
            className="absolute end-full top-1/2 me-1 flex -translate-y-1/2 items-center"
          />
          {assistant ? null : <SearchLink />}
          <BrowseMenu assistant={assistant} />
          {/* On a phone's browse pages the theme moves into Menu, to make room for Search. */}
          <ThemeToggle className={assistant ? undefined : "max-sm:hidden"} />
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

function ThemeToggle({ className }: { className?: string }) {
  const t = useT()
  const { resolvedTheme, setTheme } = useTheme()
  /* False on the server and during hydration, true after: the stored theme
     is only known in the browser. */
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
  const dark = mounted && resolvedTheme === "dark"
  return (
    <button
      type="button"
      aria-label={dark ? t.site.toLight : t.site.toDark}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className={cn(ICON_BUTTON, className)}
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
        <span lang={lang} className="max-[420px]:hidden">{LANG_LABEL[lang]}</span>
        <span lang={lang} aria-hidden="true" className="min-[421px]:hidden">{LANG_SHORT[lang]}</span>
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

/** The browse side's sections, in the bar on wide screens. */
function useSections() {
  const lang = useLang()
  const t = useT()
  const b = t.browse.nav
  return [
    { href: `/${lang}`, label: b.ask, match: (p: string) => p === `/${lang}` || p.startsWith(`/${lang}/chat`) },
    {
      href: `/${lang}/services`,
      label: b.services,
      match: (p: string) => p.startsWith(`/${lang}/services`) || p.startsWith(`/${lang}/topics`),
    },
    { href: `/${lang}/documents`, label: b.documents, match: (p: string) => p.startsWith(`/${lang}/documents`) },
    { href: `/${lang}/departments`, label: b.departments, match: (p: string) => p.startsWith(`/${lang}/departments`) },
  ]
}

function SectionNav() {
  const t = useT()
  const pathname = usePathname()
  const sections = useSections()
  return (
    <nav aria-label={t.site.mainNav} className="ms-4 hidden lg:block">
      <ul className="flex items-center gap-0.5">
        {sections.map((s) => {
          const current = s.match(pathname)
          return (
            <li key={s.href}>
              <Link
                href={s.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "inline-flex h-11 items-center rounded-full px-3.5 text-sm text-muted-foreground transition-[background-color,color] duration-150 ease-out hover:text-foreground aria-[current=page]:bg-muted aria-[current=page]:text-foreground",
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

/**
 * One button for the sections where they are not in the bar: always on the
 * landing and chat ("Browse"), and on narrow browse pages ("Menu").
 */
function BrowseMenu({ assistant }: { assistant: boolean }) {
  const t = useT()
  const pathname = usePathname()
  const sections = useSections()
  const b = t.browse.nav
  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={assistant ? b.browseLabel : b.menu}
        className={cn(
          "inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-2.5 text-sm text-foreground transition-[background-color,scale] duration-150 ease-out hover:bg-accent active:scale-[0.96] data-[popup-open]:bg-accent",
          !assistant && "lg:hidden",
          FOCUS
        )}
      >
        {assistant ? (
          <LayoutGridIcon className="size-[1.125rem]" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <MenuIcon className="size-5" strokeWidth={1.75} aria-hidden="true" />
        )}
        <span className={cn("pe-1", assistant ? "hidden sm:inline" : "inline")}>{assistant ? b.browse : b.menu}</span>
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side="bottom" align="end" sideOffset={8} className="z-50">
          <Menu.Popup className="min-w-52 origin-[var(--transform-origin)] rounded-2xl border border-transparent bg-popover p-1.5 text-popover-foreground shadow-[0_8px_24px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.08),0_0_0_1px_rgb(0_0_0/0.06)] outline-none transition-[opacity,scale] duration-150 ease-out data-[ending-style]:scale-[0.96] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.96] data-[starting-style]:opacity-0 motion-reduce:data-[ending-style]:scale-100 motion-reduce:data-[starting-style]:scale-100 dark:shadow-[0_8px_24px_rgb(0_0_0/0.5),0_0_0_1px_rgb(255_255_255/0.08)]">
            {sections.map((s) => {
              const current = s.match(pathname)
              return (
                <Menu.LinkItem
                  key={s.href}
                  aria-current={current ? "page" : undefined}
                  render={<Link href={s.href} />}
                  className="flex h-11 items-center justify-between gap-6 rounded-xl px-3 text-[0.9375rem] outline-none data-[highlighted]:bg-accent"
                >
                  {s.label}
                  {current ? <CheckIcon className="size-4" aria-hidden="true" /> : null}
                </Menu.LinkItem>
              )
            })}
            {assistant ? null : <ThemeItem />}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

/** Search is the main way in, so every browse page keeps it one tap away. */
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
      className={cn(
        "inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full px-2.5 text-sm text-muted-foreground transition-[background-color,color,scale] duration-150 ease-out hover:bg-accent hover:text-foreground active:scale-[0.96] aria-[current=page]:bg-muted aria-[current=page]:text-foreground me-1 border border-input/40 bg-card ps-3 pe-4",
        FOCUS
      )}
    >
      <SearchIcon className="size-[1.125rem]" strokeWidth={1.75} aria-hidden="true" />
      {/* Sinhala and Tamil words are wider; a narrow phone keeps the icon only. */}
      <span>{t.browse.nav.search}</span>
    </Link>
  )
}

/** Dark mode as a menu item, for phones where the bar has no room for it. */
function ThemeItem() {
  const t = useT()
  const { resolvedTheme, setTheme } = useTheme()
  const dark = resolvedTheme === "dark"
  return (
    <Menu.CheckboxItem
      closeOnClick={false}
      checked={dark}
      onCheckedChange={(on) => setTheme(on ? "dark" : "light")}
      className="mt-1 flex h-11 items-center justify-between gap-6 rounded-xl border-t px-3 text-[0.9375rem] outline-none data-[highlighted]:bg-accent sm:hidden"
    >
      {t.browse.nav.theme}
      <span
        aria-hidden="true"
        className={cn(
          "relative h-6 w-10 rounded-full bg-muted transition-colors duration-150",
          dark && "bg-primary"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 size-5 rounded-full bg-card shadow-sm transition-[inset-inline-start] duration-150",
            dark ? "start-[1.125rem]" : "start-0.5"
          )}
        />
      </span>
    </Menu.CheckboxItem>
  )
}
