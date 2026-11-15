"use client"

import { useSearchParams } from "next/navigation"

import type { Lang } from "@/lib/i18n"
import { SearchBox } from "@/components/browse/parts"

/** The search box on the results page, keeping the current query in it. */
export function SearchField({ lang }: { lang: Lang }) {
  const q = useSearchParams().get("q") ?? ""
  return <SearchBox key={q} lang={lang} defaultValue={q} autoFocus={!q} className="mt-3 max-w-3xl" />
}
