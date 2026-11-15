"use client"

import * as React from "react"
import Link from "next/link"
import { ChevronRightIcon, SearchIcon } from "lucide-react"

import { DEPARTMENTS, docsOf, pick, servicesOf, sortName } from "@/lib/catalog"
import { cn } from "@/lib/utils"
import { useLang, useT } from "@/components/gic/lang-context"
import { FOCUS } from "@/components/browse/parts"

/**
 * Departments A to Z. Each is filed under its distinctive word ("Railways",
 * not "Department"), grouped by letter with a jump row. The filter also
 * reads Sinhala and Tamil names and the short names people use (IRD, DMT).
 */
export function DepartmentList() {
  const lang = useLang()
  const t = useT()
  const b = t.browse
  const [query, setQuery] = React.useState("")
  const id = React.useId()
  const q = query.trim().toLowerCase()
  /* Letters only make sense for English names; Sinhala and Tamil pages list
     the departments in their own alphabetical order, without letter groups. */
  const byLetter = lang === "en"
  const sorted = [...DEPARTMENTS].sort((a, z) =>
    byLetter ? sortName(a).localeCompare(sortName(z)) : pick(a.name, lang).text.localeCompare(pick(z.name, lang).text, lang)
  )
  const shown = sorted.filter((d) =>
    [d.name.en, d.name.si, d.name.ta, ...(d.aka ?? []), d.summary, ...d.units.map((u) => u.name)]
      .join(" ")
      .toLowerCase()
      .includes(q)
  )
  const groups = new Map<string, typeof shown>()
  for (const d of shown) {
    const letter = byLetter ? sortName(d)[0].toUpperCase() : ""
    groups.set(letter, [...(groups.get(letter) ?? []), d])
  }
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <label htmlFor={id} className="sr-only">
          {b.dept.filter}
        </label>
        <div className="flex h-12 max-w-4xl items-center gap-3 rounded-full border border-input/40 bg-card px-5 transition-[border-color,box-shadow] duration-150 focus-within:border-ring focus-within:shadow-[0_0_0_1px_var(--ring)]">
          <SearchIcon className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            id={id}
            type="search"
            value={query}
            placeholder={b.dept.filter}
            onChange={(e) => setQuery(e.target.value)}
            className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
        </div>
        <p className="sr-only" role="status">
          {q ? t.departments.shown(shown.length) : ""}
        </p>
        <nav aria-label={b.dept.jump} className={cn("max-w-4xl", !byLetter && "hidden")}>
          <ul className="flex flex-wrap">
            {letters.map((letter) => (
              <li key={letter}>
                {groups.has(letter) ? (
                  <a
                    href={`#letter-${letter}`}
                    className={cn(
                      "inline-flex size-8 items-center justify-center rounded-full bg-muted text-sm font-medium transition-colors duration-150 hover:bg-accent",
                      FOCUS
                    )}
                  >
                    {letter}
                  </a>
                ) : (
                  <span aria-hidden="true" className="inline-flex size-8 items-center justify-center text-sm text-muted-foreground/60">
                    {letter}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {shown.length === 0 ? (
        <p className="rounded-2xl border bg-card p-6 text-muted-foreground">{b.dept.none}</p>
      ) : (
        <ul className="max-w-4xl divide-y divide-border overflow-hidden rounded-2xl border bg-card">
          {[...groups].map(([letter, list]) => (
            <li key={letter} id={`letter-${letter}`} className="scroll-mt-24">
              {letter ? (
                <h2 className="bg-muted/60 px-4 py-2 text-sm font-medium" id={`h-${letter}`}>
                  {letter}
                </h2>
              ) : null}
              <ul className="divide-y divide-border" aria-labelledby={letter ? `h-${letter}` : undefined}>
                {list.map((d) => {
                  const name = pick(d.name, lang)
                  return (
                    <li key={d.id}>
                      <Link
                        href={`/${lang}/departments/${d.id}`}
                        className={cn(
                          "group flex min-h-16 items-center gap-4 px-4 py-3.5 transition-colors duration-150 hover:bg-muted/60",
                          FOCUS,
                          "focus-visible:-outline-offset-2"
                        )}
                      >
                        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                          <span lang={name.lang} className="text-pretty">
                            <Filed name={name.text} by={byLetter ? sortName(d) : ""} />
                          </span>
                          <span lang="en" className="text-sm text-pretty text-muted-foreground">
                            {d.summary}
                          </span>
                        </span>
                        <span className="hidden shrink-0 text-sm text-muted-foreground tabular-nums sm:block">
                          {b.dept.services(servicesOf(d.id).length)} · {b.dept.docs(docsOf(d.id).length)}
                        </span>
                        <ChevronRightIcon
                          className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** The name with the word it is filed under in bold: "Department of **Railways**". */
function Filed({ name, by }: { name: string; by: string }) {
  const at = by ? name.indexOf(by) : -1
  if (at < 0) return <span className="font-medium">{name}</span>
  return (
    <>
      <span className="text-muted-foreground">{name.slice(0, at)}</span>
      <span className="font-medium">{by}</span>
      <span className="text-muted-foreground">{name.slice(at + by.length)}</span>
    </>
  )
}
