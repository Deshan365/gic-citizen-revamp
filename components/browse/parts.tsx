/**
 * Shared pieces of the browse side: page head, search box, rows for services,
 * documents and topics. Server components; quiet surfaces, one accent.
 */

import Link from "next/link"
import {
  ArrowUpIcon,
  BookOpenIcon,
  BriefcaseBusinessIcon,
  ChartColumnIcon,
  ChevronRightIcon,
  FilePenLineIcon,
  HeartPulseIcon,
  HouseIcon,
  IdCardIcon,
  MegaphoneIcon,
  MessagesSquareIcon,
  PlaneIcon,
  ScaleIcon,
  SearchIcon,
  StampIcon,
  TrainFrontIcon,
  UsersRoundIcon,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import {
  docTitle,
  getDepartment,
  pick,
  servicesUsing,
  type Doc,
  type DocType,
  type Service,
  type Topic,
  type TopicKey,
} from "@/lib/catalog"
import { LANG_LABEL, getDict, type Lang } from "@/lib/i18n"

export const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

export const TOPIC_ICON: Record<TopicKey, LucideIcon> = {
  identity: IdCardIcon,
  travel: PlaneIcon,
  business: BriefcaseBusinessIcon,
  transport: TrainFrontIcon,
  health: HeartPulseIcon,
  land: HouseIcon,
  work: UsersRoundIcon,
  permits: StampIcon,
}

export const DOC_ICON: Record<DocType, LucideIcon> = {
  form: FilePenLineIcon,
  guide: BookOpenIcon,
  notice: MegaphoneIcon,
  faq: MessagesSquareIcon,
  act: ScaleIcon,
  report: ChartColumnIcon,
}

/** The page's width and padding; the footer sits outside it. */
export function Page({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 pt-6 pb-20 sm:px-6",
        className
      )}
    >
      {children}
    </div>
  )
}

export type Crumb = { label: string; href?: string; lang?: string }

export function Head({
  crumbs,
  title,
  titleLang,
  intro,
  introLang,
  notice,
  children,
}: {
  /** A note that must be read before the title, such as a language fallback. */
  notice?: React.ReactNode
  crumbs: Crumb[]
  title: string
  titleLang?: string
  intro?: string
  introLang?: string
  children?: React.ReactNode
}) {
  return (
    <header className="flex flex-col gap-3">
      <nav aria-label="Breadcrumb" className="-ms-1">
        {/* A phone has room for one step: back to the parent. */}
        {crumbs.length > 1 && crumbs[crumbs.length - 2].href ? (
          <Link
            href={crumbs[crumbs.length - 2].href!}
            lang={crumbs[crumbs.length - 2].lang}
            className={cn(
              "inline-flex min-h-11 items-center gap-1 rounded-md px-1 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground sm:hidden",
              FOCUS
            )}
          >
            <ChevronRightIcon
              className="size-4 rotate-180 rtl:rotate-0"
              aria-hidden="true"
            />
            {crumbs[crumbs.length - 2].label}
          </Link>
        ) : null}
        <ol className="hidden flex-wrap items-center text-sm text-muted-foreground sm:flex">
          {crumbs.map((crumb, i) => (
            <li
              key={`${crumb.label}-${i}`}
              className="flex min-w-0 items-center"
              lang={crumb.lang}
            >
              {i > 0 ? (
                <ChevronRightIcon
                  className="mx-0.5 size-3.5 shrink-0 opacity-60"
                  aria-hidden="true"
                />
              ) : null}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-md px-1 transition-colors duration-150 hover:text-foreground",
                    FOCUS
                  )}
                >
                  {crumb.label}
                </Link>
              ) : (
                <span
                  aria-current="page"
                  className="truncate px-1 text-foreground"
                >
                  {crumb.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <h1
        lang={titleLang}
        className="max-w-3xl text-[2rem] leading-tight font-medium tracking-tight text-balance wrap-break-word sm:text-[2.5rem]"
      >
        {title}
      </h1>
      {notice ? <p className="max-w-2xl text-sm text-pretty text-muted-foreground">{notice}</p> : null}
      {intro ? (
        <p
          lang={introLang}
          className="max-w-2xl text-lg text-pretty text-muted-foreground"
        >
          {intro}
        </p>
      ) : null}
      {children}
    </header>
  )
}

/**
 * One search for services, documents and departments. A plain GET form, so it
 * works before the page's scripts load.
 */
export function SearchBox({
  lang,
  defaultValue,
  autoFocus,
  className,
}: {
  lang: Lang
  defaultValue?: string
  autoFocus?: boolean
  className?: string
}) {
  const t = getDict(lang).browse.home
  return (
    <form
      role="search"
      action={`/${lang}/search`}
      className={cn("w-full max-w-2xl", className)}
    >
      <label htmlFor="browse-search" className="sr-only">
        {t.searchLabel}
      </label>
      <div className="flex h-14 items-center gap-2 rounded-full border border-input/40 bg-card ps-5 pe-1.5 shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition-[border-color,box-shadow] duration-150 focus-within:border-ring focus-within:shadow-[0_0_0_1px_var(--ring)]">
        <SearchIcon
          className="size-5 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          id="browse-search"
          name="q"
          type="search"
          defaultValue={defaultValue}
          autoFocus={autoFocus}
          placeholder={t.placeholder}
          autoComplete="off"
          className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          type="submit"
          aria-label={t.search}
          className={cn(
            "inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-[scale,background-color] duration-150 ease-out hover:bg-(--gold-300) active:scale-[0.96]",
            FOCUS
          )}
        >
          <ArrowUpIcon
            className="size-5 rotate-90 rtl:-rotate-90"
            strokeWidth={2.25}
            aria-hidden="true"
          />
        </button>
      </div>
    </form>
  )
}

export function SectionTitle({
  id,
  children,
  aside,
}: {
  id: string
  children: React.ReactNode
  aside?: React.ReactNode
}) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2 id={id} className="text-xl font-medium tracking-tight">
        {children}
      </h2>
      {aside}
    </div>
  )
}

/** A soft icon well, the same in every list. */
export function IconWell({
  icon: Icon,
  className,
}: {
  icon: LucideIcon
  className?: string
}) {
  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground",
        className
      )}
      aria-hidden="true"
    >
      <Icon className="size-[1.125rem]" strokeWidth={1.75} />
    </span>
  )
}

const ROW = cn(
  "group flex min-h-16 items-center gap-4 px-4 py-3.5 transition-colors duration-150 hover:bg-muted/60",
  FOCUS,
  "focus-visible:-outline-offset-2"
)

/** A list of rows inside one card, divided by hairlines. */
export function RowList({
  children,
  label,
}: {
  children: React.ReactNode
  label?: string
}) {
  return (
    <ul
      aria-label={label}
      className="divide-y divide-border overflow-hidden rounded-2xl border bg-card"
    >
      {children}
    </ul>
  )
}

export function TopicRow({
  topic,
  lang,
  count,
}: {
  topic: Topic
  lang: Lang
  count: number
}) {
  const t = getDict(lang).browse
  const need = pick(topic.need, lang)
  const title = pick(topic.title, lang)
  return (
    <li>
      <Link href={`/${lang}/topics/${topic.id}`} className={ROW}>
        <IconWell icon={TOPIC_ICON[topic.id]} />
        <span className="flex min-w-0 flex-1 flex-col">
          <span lang={title.lang} className="font-medium text-pretty">
            {title.text}
          </span>
          <span className="text-sm text-pretty text-muted-foreground">
            <span lang={need.lang}>{need.text}</span>
            <span className="whitespace-nowrap">
              <span aria-hidden="true">{" · "}</span>
              {t.topic.count(count)}
            </span>
          </span>
        </span>
        <ChevronRightIcon
          className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180"
          aria-hidden="true"
        />
      </Link>
    </li>
  )
}

export function ServiceRow({
  service,
  lang,
  meta,
  icon,
}: {
  service: Service
  lang: Lang
  /** A line in place of the summary, such as "Service · Passports and travel". */
  meta?: React.ReactNode
  /** Show the topic's icon, for lists that mix kinds of result. */
  icon?: boolean
}) {
  const title = pick(service.title, lang)
  const summary = pick(service.summary, lang)
  return (
    <li>
      <Link href={`/${lang}/services/${service.id}`} className={ROW}>
        {icon ? <IconWell icon={TOPIC_ICON[service.topic]} /> : null}
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span lang={title.lang} className="font-medium text-pretty">
            {title.text}
          </span>
          <span lang={meta ? undefined : summary.lang} className="text-sm text-pretty text-muted-foreground">
            {meta ?? summary.text}
          </span>
        </span>
        <ChevronRightIcon
          className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180"
          aria-hidden="true"
        />
      </Link>
    </li>
  )
}

export function formatDate(iso: string, lang: Lang) {
  const locale = lang === "si" ? "si-LK" : lang === "ta" ? "ta-LK" : "en-GB"
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
    .format(new Date(iso))
    .replace("Sept", "Sep")
}

/** Which language versions exist, by their own names, as plain text. */
export function Versions({ doc, className }: { doc: Doc; className?: string }) {
  return (
    <span className={cn("inline", className)}>
      {doc.versions.map((x, i) => (
        <span key={x.lang}>
          {i > 0 ? ", " : null}
          <span lang={x.lang}>{LANG_LABEL[x.lang]}</span>
        </span>
      ))}
    </span>
  )
}

/** One line of facts, separated by dots, that wraps without orphaned dots. */
export function Meta({ items, className }: { items: React.ReactNode[]; className?: string }) {
  const shown = items.filter(Boolean)
  return (
    <span className={cn("text-sm text-pretty text-muted-foreground", className)}>
      {shown.map((item, i) => (
        <span key={i}>
          {i > 0 ? <span aria-hidden="true">{" · "}</span> : null}
          {item}
        </span>
      ))}
    </span>
  )
}

export function DocRow({
  doc,
  lang,
  showDepartment = true,
  showType = true,
  showUse = true,
  exclude,
  compact = false,
}: {
  doc: Doc
  lang: Lang
  showDepartment?: boolean
  /** Off when the list is already filtered to one type. */
  showType?: boolean
  /** Say which services use it, so a library row leads to a task. */
  showUse?: boolean
  /** The service whose page this is; it is left out of "used for". */
  exclude?: string
  /** In a narrow rail: title, type and date only. */
  compact?: boolean
}) {
  const t = getDict(lang).browse
  const title = docTitle(doc, lang)
  const department = getDepartment(doc.department)!
  const dept = pick(department.name, lang)
  const using = showUse && !compact ? servicesUsing(doc.id) : []
  const use = using.filter((s) => s.id !== exclude)
  return (
    <li>
      <Link href={`/${lang}/documents/${doc.id}`} className={cn(ROW, "items-start")}>
        <IconWell icon={DOC_ICON[doc.type]} className="mt-0.5 max-sm:hidden" />
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span lang={title.lang} className={cn("font-medium text-pretty", compact && "line-clamp-3")}>
            {title.text}
          </span>
          <Meta
            items={[
              showType ? t.types[doc.type] : null,
              showDepartment ? <span lang={dept.lang}>{dept.text}</span> : null,
              <span key="d" className="whitespace-nowrap">
                {doc.type === "act"
                  ? t.doc.enacted(doc.published.slice(0, 4))
                  : t.doc.updatedShort(formatDate(doc.updated ?? doc.published, lang))}
              </span>,
              compact ? null : <Versions key="v" doc={doc} />,
            ]}
          />
          {showUse && !compact && !using.length ? (
            <span className="text-sm text-pretty text-muted-foreground">{t.doc.referenceOnly}</span>
          ) : null}
          {exclude && using.length && !use.length ? (
            <span className="text-sm text-pretty text-muted-foreground">{t.doc.onlyHere}</span>
          ) : null}
          {use.length ? (
            <span className="text-sm text-pretty text-muted-foreground">
              {exclude ? t.doc.alsoUsedFor : t.doc.usedFor}{" "}
              {use.map((s, i) => {
                const name = pick(s.title, lang)
                return (
                  <span key={s.id}>
                    {i > 0 ? ", " : null}
                    <span lang={name.lang} className="text-foreground">
                      {name.text}
                    </span>
                  </span>
                )
              })}
            </span>
          ) : null}
        </span>
        <ChevronRightIcon
          className="mt-3 size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180"
          aria-hidden="true"
        />
      </Link>
    </li>
  )
}

/** Marks a block that is shown in English on a Sinhala or Tamil page. */
export function InEnglish({ lang }: { lang: Lang }) {
  if (lang === "en") return null
  return (
    <span className="inline-flex w-fit items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
      <span lang="en">EN</span>
      <span aria-hidden="true">·</span>
      {getDict(lang).browse.inEnglish}
    </span>
  )
}

/** A footnote saying the content is a sample. */
export function SampleNote({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-muted-foreground">{children}</p>
}
