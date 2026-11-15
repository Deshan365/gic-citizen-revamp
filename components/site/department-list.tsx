"use client"

import * as React from "react"
import Link from "next/link"
import { Building2Icon, ChevronRightIcon, SearchIcon } from "lucide-react"

import { DEPARTMENTS } from "@/lib/content"
import { useLang, useT } from "@/components/gic/lang-context"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

export function DepartmentList() {
  const lang = useLang()
  const t = useT()
  const [query, setQuery] = React.useState("")
  const id = React.useId()
  const q = query.trim().toLowerCase()
  const shown = DEPARTMENTS.filter((d) => d.name.toLowerCase().includes(q))

  return (
    <div className="flex flex-col gap-6">
      <div className="max-w-xl">
        <label htmlFor={id} className="mb-2 block text-sm font-medium">
          {t.departments.searchLabel}
        </label>
        <InputGroup className="h-12 border-input bg-card shadow-xs">
          <InputGroupAddon>
            <SearchIcon aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupInput
            id={id}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="text-base"
          />
        </InputGroup>
        <p className="sr-only" role="status">
          {q ? t.departments.shown(shown.length) : ""}
        </p>
      </div>

      {shown.length === 0 ? (
        <p className="rounded-2xl border bg-card p-6">{t.departments.none}</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((d) => (
            <li key={d.id}>
              <Link
                href={`/${lang}/departments/${d.id}`}
                className="group flex h-full flex-col gap-3 rounded-2xl border bg-card p-5 outline-none hover:border-primary focus-visible:ring-3 focus-visible:ring-ring/30"
              >
                <Building2Icon className="size-6 text-accent-text" aria-hidden="true" />
                <span lang="en" className="font-semibold">
                  {d.name}
                </span>
                <span lang="en" className="text-sm text-muted-foreground">
                  {d.summary}
                </span>
                <span className="mt-auto flex items-center gap-1 pt-2 text-sm font-medium">
                  {t.departments.count(d.services.length)}
                  <ChevronRightIcon
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
