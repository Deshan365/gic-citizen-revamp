"use client"

/**
 * The document library: every source document, narrowed by words, type,
 * department, topic and language. The filters live in the address, so a
 * filtered list can be shared or bookmarked.
 */

import * as React from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import {
  ChevronDownIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  XIcon,
} from "lucide-react"

import {
  DEPARTMENTS,
  DOCS,
  DOC_TYPES,
  TOPICS,
  docTitle,
  getDepartment,
  pick,
  searchWords,
  type DocType,
} from "@/lib/catalog"
import { LANGS, LANG_LABEL } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { useLang, useT } from "@/components/gic/lang-context"
import { DocRow, FOCUS, RowList } from "@/components/browse/parts"

const CHIP = cn(
  "inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm transition-[background-color,border-color,color] duration-150 ease-out hover:bg-accent aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background",
  FOCUS
)

function Select({
  label,
  value,
  onChange,
  children,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  children: React.ReactNode
}) {
  const id = React.useId()
  return (
    <div className="relative flex min-w-0 flex-col">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "h-11 w-full min-w-0 appearance-none truncate rounded-full border bg-card ps-4 pe-10 text-sm transition-colors duration-150 hover:bg-accent",
          value && "border-foreground/40",
          FOCUS
        )}
      >
        {children}
      </select>
      <ChevronDownIcon
        className="pointer-events-none absolute end-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
    </div>
  )
}

export function Library() {
  const lang = useLang()
  const t = useT()
  const b = t.browse
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()

  const type = (params.get("type") ?? "") as DocType | ""
  const department = params.get("department") ?? ""
  const language = params.get("language") ?? ""
  const topic = params.get("topic") ?? ""
  const sort = params.get("sort") === "az" ? "az" : ""
  const [text, setText] = React.useState(params.get("q") ?? "")
  const [open, setOpen] = React.useState(
    Boolean(department || language || topic)
  )
  const words = searchWords(text)

  function set(key: string, value: string) {
    const next = new URLSearchParams(params.toString())
    if (value) next.set(key, value)
    else next.delete(key)
    const query = next.toString()
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false })
  }

  const base = DOCS.filter(
    (d) =>
      (!words.length ||
        words.every((w) =>
          [
            ...d.versions.map((x) => x.title),
            d.summary,
            ...d.points,
            getDepartment(d.department)!.name.en,
          ]
            .join(" ")
            .toLowerCase()
            .includes(w)
        )) &&
      (!department || d.department === department) &&
      (!language || d.versions.some((x) => x.lang === language)) &&
      (!topic || d.topics.includes(topic as never))
  )
  const shown = base
    .filter((d) => !type || d.type === type)
    .sort((a, z) =>
      sort === "az"
        ? docTitle(a, lang).text.localeCompare(docTitle(z, lang).text)
        : (z.updated ?? z.published).localeCompare(a.updated ?? a.published)
    )
  const count = (k: DocType | "") =>
    k ? base.filter((d) => d.type === k).length : base.length
  const filtered = Boolean(department || language || topic || text || sort)
  const more = [department, language, topic].filter(Boolean).length

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex gap-2">
          <label htmlFor="doc-search" className="sr-only">
            {b.docs.search}
          </label>
          <div className="flex h-12 min-w-0 flex-1 items-center gap-3 rounded-full border border-input/40 bg-card px-5 transition-[border-color,box-shadow] duration-150 focus-within:border-ring focus-within:shadow-[0_0_0_1px_var(--ring)]">
            <SearchIcon
              className="size-5 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              id="doc-search"
              type="search"
              value={text}
              placeholder={b.docs.search}
              onChange={(e) => setText(e.target.value)}
              onBlur={() => set("q", text.trim())}
              onKeyDown={(e) => {
                if (e.key === "Enter") set("q", text.trim())
              }}
              className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
            />
          </div>
          {/* On a phone the other filters fold behind one button. */}
          <button
            type="button"
            aria-expanded={open}
            aria-controls="more-filters"
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "inline-flex h-12 shrink-0 items-center gap-2 rounded-full border bg-card px-4 text-sm transition-colors duration-150 hover:bg-accent aria-expanded:border-foreground/40 sm:hidden",
              FOCUS
            )}
          >
            <SlidersHorizontalIcon className="size-4" aria-hidden="true" />
            {b.docs.filters}
            {more ? (
              <span className="tabular-nums opacity-60">{more}</span>
            ) : null}
          </button>
        </div>

        {/* Type is the filter people reach for first, so it is always in view. */}
        <div
          role="group"
          aria-label={b.docs.type}
          className="-mx-4 flex [scrollbar-width:none] gap-2 overflow-x-auto [mask-image:linear-gradient(to_right,black_85%,transparent)] px-4 pb-1 sm:mx-0 sm:flex-wrap sm:[mask-image:none] sm:px-0"
        >
          {(["", ...DOC_TYPES] as const).map((k) => (
            <button
              key={k || "all"}
              type="button"
              aria-pressed={type === k}
              onClick={() => set("type", k)}
              className={CHIP}
            >
              {k ? b.typesPlural[k] : b.docs.allTypes}
              <span className="tabular-nums opacity-60">{count(k)}</span>
            </button>
          ))}
        </div>

        <div
          id="more-filters"
          className={cn(
            "gap-2 sm:grid sm:grid-cols-4",
            open ? "grid" : "hidden"
          )}
        >
          <Select
            label={b.docs.department}
            value={department}
            onChange={(v) => set("department", v)}
          >
            <option value="">{b.docs.allDepartments}</option>
            {DEPARTMENTS.map((d) => (
              <option key={d.id} value={d.id}>
                {pick(d.name, lang).text}
              </option>
            ))}
          </Select>
          <Select
            label={b.docs.topic}
            value={topic}
            onChange={(v) => set("topic", v)}
          >
            <option value="">{b.docs.allTopics}</option>
            {TOPICS.map((x) => (
              <option key={x.id} value={x.id}>
                {pick(x.title, lang).text}
              </option>
            ))}
          </Select>
          <Select
            label={b.docs.language}
            value={language}
            onChange={(v) => set("language", v)}
          >
            <option value="">{b.docs.allLanguages}</option>
            {LANGS.map((l) => (
              <option key={l} value={l} lang={l}>
                {LANG_LABEL[l]}
              </option>
            ))}
          </Select>
          <Select
            label={b.docs.sort}
            value={sort}
            onChange={(v) => set("sort", v)}
          >
            <option value="">{b.docs.newest}</option>
            <option value="az">{b.docs.az}</option>
          </Select>
        </div>
      </div>

      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p
          role="status"
          className="text-sm whitespace-nowrap text-muted-foreground max-sm:w-full"
        >
          {b.docs.shown(shown.length)}
        </p>
        {filtered ? (
          <button
            type="button"
            onClick={() => {
              setText("")
              router.replace(pathname, { scroll: false })
            }}
            className={cn(
              "inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm transition-colors duration-150 hover:bg-accent",
              FOCUS
            )}
          >
            <XIcon className="size-4" aria-hidden="true" />
            {b.docs.clear}
          </button>
        ) : null}
      </div>

      {shown.length ? (
        <RowList>
          {shown.map((doc) => (
            <DocRow
              key={doc.id}
              doc={doc}
              lang={lang}
              showType={!type}
              showDepartment={!department}
              showUse
            />
          ))}
        </RowList>
      ) : (
        <p className="rounded-2xl border bg-card p-6 text-muted-foreground">
          {b.docs.none}
        </p>
      )}
    </div>
  )
}
