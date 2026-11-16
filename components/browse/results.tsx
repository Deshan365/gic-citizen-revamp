"use client"

/**
 * Search results across topics, services, documents and departments, in tabs
 * with counts. Each result shows where it lives and the words that matched.
 * When nothing matches, the question can go to the assistant as it is.
 */

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Building2Icon, ChevronRightIcon, SparklesIcon } from "lucide-react"

import {
  TOPICS,
  docTitle,
  docsOf,
  getDepartment,
  getTopic,
  pick,
  search,
  searchWords,
  servicesIn,
  servicesOf,
  servicesUsing,
  type Doc,
  type Hit,
} from "@/lib/catalog"
import { setHandoff } from "@/lib/handoff"
import { cn } from "@/lib/utils"
import { useLang, useT } from "@/components/gic/lang-context"
import {
  DOC_ICON,
  FOCUS,
  IconWell,
  Meta,
  RowList,
  TOPIC_ICON,
  TopicRow,
  Versions,
  formatDate,
} from "@/components/browse/parts"
import type { LucideIcon } from "lucide-react"

type Tab = "all" | Hit["kind"]
const TABS: Tab[] = ["all", "topic", "service", "document", "department"]

/** Bold the words that matched, so people can see why a result is there. */
function Marked({ text, words }: { text: string; words: string[] }) {
  if (!words.length) return <>{text}</>
  /* Whole words: "tickets" is bold entire when "ticket" matched. */
  /* Whole words, and neighbouring matches as one span ("season tickets"). */
  const word = `[\\p{L}\\p{M}\\d]*(?:${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})[\\p{L}\\p{M}\\d]*`
  const pattern = new RegExp(`(${word}(?:\\s+${word})*)`, "giu")
  return (
    <>
      {text.split(pattern).map((part, i) =>
        i % 2 === 1 ? (
          <mark
            key={i}
            className="rounded-sm bg-(--gold-100) text-foreground dark:bg-(--gold-900)"
          >
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </>
  )
}

function ResultRow({
  href,
  icon,
  title,
  titleLang,
  path,
  snippet,
  snippetLang,
  words,
  extra,
}: {
  href: string
  icon: LucideIcon
  title: string
  titleLang?: string
  path: React.ReactNode
  snippet?: string
  snippetLang?: string
  words: string[]
  extra?: React.ReactNode
}) {
  return (
    <li>
      <Link
        href={href}
        className={cn(
          "group flex items-start gap-4 px-4 py-4 transition-colors duration-150 hover:bg-muted/60",
          FOCUS,
          "focus-visible:-outline-offset-2"
        )}
      >
        <IconWell icon={icon} className="mt-0.5" />
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span lang={titleLang} className="font-medium text-pretty">
            <Marked text={title} words={words} />
          </span>
          {snippet ? (
            <span
              lang={snippetLang}
              className="text-sm text-pretty text-muted-foreground"
            >
              <Marked text={snippet} words={words} />
            </span>
          ) : null}
          {/* Where it lives, under the title (as a path, not a label above it). */}
          <span className="text-sm text-muted-foreground">{path}</span>
          {extra}
        </span>
        <ChevronRightIcon
          className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180"
          aria-hidden="true"
        />
      </Link>
    </li>
  )
}

/** Which services use a document, or that it is for reference. */
function UsedFor({ doc }: { doc: Doc }) {
  const lang = useLang()
  const b = useT().browse
  const use = servicesUsing(doc.id)
  if (!use.length)
    return (
      <span className="text-sm text-muted-foreground">
        {b.doc.referenceOnly}
      </span>
    )
  return (
    <span className="text-sm text-pretty text-muted-foreground">
      {b.doc.usedFor}{" "}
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
  )
}

export function Results() {
  const lang = useLang()
  const t = useT()
  const b = t.browse
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const q = (params.get("q") ?? "").trim()
  const words = React.useMemo(() => searchWords(q), [q])
  const hits = React.useMemo(() => search(q), [q])
  const count = (k: Tab) =>
    k === "all" ? hits.length : hits.filter((h) => h.kind === k).length
  const tab = ((params.get("tab") as Tab) ?? "all") || "all"
  const shown = tab === "all" ? hits : hits.filter((h) => h.kind === tab)
  const label: Record<Tab, string> = {
    all: b.search.all,
    topic: b.search.topics,
    service: b.search.services,
    document: b.search.documents,
    department: b.search.departments,
  }

  function ask() {
    setHandoff({ text: q })
    router.push(`/${lang}/chat`)
  }

  const askButton = (
    <button
      type="button"
      onClick={ask}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-full border bg-card px-5 text-sm font-medium transition-[scale,background-color] duration-150 ease-out hover:bg-accent active:scale-[0.97]",
        FOCUS
      )}
    >
      <SparklesIcon className="size-4" strokeWidth={1.75} aria-hidden="true" />
      {b.search.askInstead}
    </button>
  )

  /* No query, or nothing found: offer the topics, the way in that always works. */
  const topics = (
    <section aria-labelledby="try-topics" className="flex flex-col gap-3">
      <h2 id="try-topics" className="text-sm font-medium text-muted-foreground">
        {b.home.needs}
      </h2>
      <RowList>
        {TOPICS.map((topic) => (
          <TopicRow
            key={topic.id}
            topic={topic}
            lang={lang}
            count={servicesIn(topic.id).length}
          />
        ))}
      </RowList>
    </section>
  )

  if (!q)
    return (
      <div className="flex max-w-3xl flex-col gap-8">
        <p className="text-muted-foreground">{b.search.empty}</p>
        {topics}
      </div>
    )

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,48rem)_18rem] lg:gap-16">
      <div className="flex min-w-0 flex-col gap-6">
        <p role="status" className="text-muted-foreground">
          {b.search.results(hits.length)} {b.search.for}{" "}
          <span className="text-foreground">“{q}”</span>
        </p>

        {hits.length ? (
          <>
            <div
              role="tablist"
              aria-label={b.search.h1}
              className="flex flex-wrap gap-x-1 border-b"
            >
              {TABS.filter((k) => k === "all" || count(k)).map((k) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  aria-selected={tab === k}
                  onClick={() => {
                    const next = new URLSearchParams(params.toString())
                    if (k === "all") next.delete("tab")
                    else next.set("tab", k)
                    router.replace(`${pathname}?${next}`, { scroll: false })
                  }}
                  className={cn(
                    "-mb-px inline-flex min-h-11 shrink-0 items-center gap-1.5 border-b-2 border-transparent px-3 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground aria-selected:border-foreground aria-selected:text-foreground",
                    FOCUS
                  )}
                >
                  {label[k]}
                  <span className="tabular-nums opacity-60">{count(k)}</span>
                </button>
              ))}
            </div>

            <RowList>
              {shown.map((hit) => {
                if (hit.kind === "topic") {
                  const need = pick(hit.item.need, lang)
                  const title = pick(hit.item.title, lang)
                  return (
                    <ResultRow
                      key={`t-${hit.item.id}`}
                      href={`/${lang}/topics/${hit.item.id}`}
                      icon={TOPIC_ICON[hit.item.id]}
                      title={title.text}
                      titleLang={title.lang}
                      path={
                        <Meta
                          items={[
                            b.search.topic,
                            b.topic.count(servicesIn(hit.item.id).length),
                          ]}
                        />
                      }
                      snippet={need.text}
                      snippetLang={need.lang}
                      words={words}
                    />
                  )
                }
                if (hit.kind === "service") {
                  const title = pick(hit.item.title, lang)
                  const summary = pick(hit.item.summary, lang)
                  const topic = pick(getTopic(hit.item.topic)!.title, lang)
                  return (
                    <ResultRow
                      key={`s-${hit.item.id}`}
                      href={`/${lang}/services/${hit.item.id}`}
                      icon={TOPIC_ICON[hit.item.topic]}
                      title={title.text}
                      titleLang={title.lang}
                      path={
                        <Meta
                          items={[
                            b.search.service,
                            <span
                              key="d"
                              lang={
                                pick(
                                  getDepartment(hit.item.department)!.name,
                                  lang
                                ).lang
                              }
                            >
                              {
                                pick(
                                  getDepartment(hit.item.department)!.name,
                                  lang
                                ).text
                              }
                            </span>,
                            <span key="t" lang={topic.lang}>
                              {topic.text}
                            </span>,
                          ]}
                        />
                      }
                      snippet={summary.text}
                      snippetLang={summary.lang}
                      words={words}
                    />
                  )
                }
                if (hit.kind === "document") {
                  const doc = hit.item
                  const title = docTitle(doc, lang)
                  const dept = pick(getDepartment(doc.department)!.name, lang)
                  return (
                    <ResultRow
                      key={`d-${doc.id}`}
                      href={`/${lang}/documents/${doc.id}`}
                      icon={DOC_ICON[doc.type]}
                      title={title.text}
                      titleLang={title.lang}
                      path={
                        <Meta
                          items={[
                            b.types[doc.type],
                            <span key="d" lang={dept.lang}>
                              {dept.text}
                            </span>,
                            <span key="t" className="whitespace-nowrap">
                              {formatDate(doc.updated ?? doc.published, lang)}
                            </span>,
                            <Versions key="v" doc={doc} />,
                          ]}
                        />
                      }
                      snippet={doc.summary}
                      snippetLang="en"
                      words={words}
                      extra={<UsedFor doc={doc} />}
                    />
                  )
                }
                const name = pick(hit.item.name, lang)
                return (
                  <ResultRow
                    key={`p-${hit.item.id}`}
                    href={`/${lang}/departments/${hit.item.id}`}
                    icon={Building2Icon}
                    title={name.text}
                    titleLang={name.lang}
                    path={
                      <Meta
                        items={[
                          b.search.department,
                          b.dept.services(servicesOf(hit.item.id).length),
                          b.dept.docs(docsOf(hit.item.id).length),
                        ]}
                      />
                    }
                    snippet={hit.item.summary}
                    snippetLang="en"
                    words={words}
                  />
                )
              })}
            </RowList>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {askButton}
            </div>
          </>
        ) : (
          <div className="flex flex-col gap-8">
            <div className="flex flex-col items-start gap-4 rounded-2xl border bg-card p-6">
              <p className="text-pretty">{b.search.none}</p>
              {askButton}
            </div>
            {topics}
          </div>
        )}
      </div>
      <aside className="hidden lg:block">
        <div className="sticky top-24 flex flex-col items-start gap-3 rounded-2xl border bg-card p-5">
          <p className="font-medium">{b.home.askTitle}</p>
          <p className="text-sm text-pretty text-muted-foreground">
            {b.home.askBody}
          </p>
          {askButton}
        </div>
      </aside>
    </div>
  )
}
