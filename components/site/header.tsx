"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "@base-ui/react/menu"
import { CheckIcon, LandmarkIcon, MenuIcon, MoonIcon, SearchIcon } from "lucide-react"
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
            className={cn("flex min-h-11 min-w-11 items-center gap-3 rounded-full", FOCUS)}
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <LandmarkIcon className="size-[1.125rem]" strokeWidth={2} aria-hidden="true" />
            </span>
            <span className="truncate text-[0.9375rem] font-medium tracking-tight" aria-hidden="true">
              {/* The full name needs room: on browse pages it shares the bar
                  with the sections, so it waits for a wide screen. */}
              <span className={assistant ? "md:hidden" : "xl:hidden"}>{t.site.short}</span>
              <span className={assistant ? "hidden md:inline" : "hidden xl:inline"}>{t.site.name}</span>
            </span>
          </Link>
          <Badge variant="outline" className="hidden shrink-0 font-normal text-muted-foreground sm:inline-flex">
            {t.site.beta}
          </Badge>
          {assistant ? null : <SectionNav />}
        </div>
        <div className="relative flex shrink-0 items-center gap-1">
          {/* A page action sits just before the controls but out of their
              flow, so nothing shifts when it comes and goes. */}
          <div id={HEADER_ACTIONS_ID} className="absolute end-full top-1/2 me-1 flex -translate-y-1/2 items-center" />
          {assistant ? null : <SearchLink />}
          <LanguageLinks />
          <SiteMenu assistant={assistant} />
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
      className={cn(ICON_BUTTON, "max-md:hidden aria-[current=page]:bg-muted")}
    >
      <SearchIcon className="size-5" strokeWidth={1.75} aria-hidden="true" />
    </Link>
  )
}

const ITEM =
  "flex h-11 items-center justify-between gap-6 rounded-xl px-3 text-[0.9375rem] outline-none data-[highlighted]:bg-accent"

/**
 * The one menu. Everything that is not in the bar lives here: the sections
 * (on phones and on the landing and chat), search, the language on phones,
 * and dark mode.
 */
function SiteMenu({ assistant }: { assistant: boolean }) {
  const lang = useLang()
  const t = useT()
  const pathname = usePathname()
  const pathFor = usePathFor()
  const sections = useSections()
  const b = t.browse.nav
  const { resolvedTheme, setTheme } = useTheme()
  const dark = resolvedTheme === "dark"
  return (
    <Menu.Root>
      <Menu.Trigger aria-label={b.menu} className={cn(ICON_BUTTON, "data-[popup-open]:bg-accent")}>
        <MenuIcon className="size-5" strokeWidth={1.75} aria-hidden="true" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side="bottom" align="end" sideOffset={8} className="z-50">
          <Menu.Popup className="max-h-[var(--available-height)] min-w-60 origin-[var(--transform-origin)] overflow-y-auto overscroll-contain rounded-2xl border border-transparent bg-popover p-1.5 text-popover-foreground shadow-[0_8px_24px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.08),0_0_0_1px_rgb(0_0_0/0.06)] outline-none transition-[opacity,scale] duration-150 ease-out data-[ending-style]:scale-[0.96] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.96] data-[starting-style]:opacity-0 motion-reduce:data-[ending-style]:scale-100 motion-reduce:data-[starting-style]:scale-100 dark:shadow-[0_8px_24px_rgb(0_0_0/0.5),0_0_0_1px_rgb(255_255_255/0.08)]">
            {/* Sections: always here on the landing and chat; on browse pages
                only until the bar has room for them. */}
            <Menu.Group className={assistant ? undefined : "lg:hidden"}>
              {sections.map((s) => {
                const current = s.match(pathname)
                return (
                  <Menu.LinkItem
                    key={s.href}
                    aria-current={current ? "page" : undefined}
                    render={<Link href={s.href} />}
                    className={ITEM}
                  >
                    {s.label}
                    {current ? <CheckIcon className="size-4" aria-hidden="true" /> : null}
                  </Menu.LinkItem>
                )
              })}
            </Menu.Group>
            <Menu.LinkItem
              render={<Link href={`/${lang}/search`} />}
              className={cn(ITEM, "justify-start gap-3", assistant ? undefined : "md:hidden")}
            >
              <SearchIcon className="size-4 text-muted-foreground" aria-hidden="true" />
              {b.search}
            </Menu.LinkItem>

            {/* Language: in the bar from md up, here on phones. */}
            <Menu.Separator className="mx-3 my-1.5 h-px bg-border md:hidden" />
            <Menu.Group className="md:hidden">
              <Menu.GroupLabel className="px-3 pt-1 pb-1 text-sm text-muted-foreground">{t.site.language}</Menu.GroupLabel>
              {LANGS.map((id) => (
                <Menu.LinkItem
                  key={id}
                  lang={id}
                  hrefLang={id}
                  aria-current={id === lang ? "true" : undefined}
                  render={<Link href={pathFor(id)} />}
                  className={ITEM}
                >
                  {LANG_LABEL[id]}
                  {id === lang ? <CheckIcon className="size-4" aria-hidden="true" /> : null}
                </Menu.LinkItem>
              ))}
            </Menu.Group>

            <Menu.Separator className="mx-3 my-1.5 h-px bg-border" />
            <Menu.CheckboxItem
              closeOnClick={false}
              checked={dark}
              onCheckedChange={(on) => setTheme(on ? "dark" : "light")}
              className={ITEM}
            >
              <span className="flex items-center gap-3">
                <MoonIcon className="size-4 text-muted-foreground" aria-hidden="true" />
                {b.theme}
              </span>
              <span
                aria-hidden="true"
                className={cn("relative h-6 w-10 shrink-0 rounded-full bg-muted transition-colors duration-150", dark && "bg-primary")}
              >
                <span
                  className={cn(
                    "absolute top-0.5 size-5 rounded-full bg-card shadow-sm transition-[inset-inline-start] duration-150",
                    dark ? "start-[1.125rem]" : "start-0.5"
                  )}
                />
              </span>
            </Menu.CheckboxItem>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
