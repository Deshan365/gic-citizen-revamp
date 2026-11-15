import type { Metadata } from "next"

import { getDict, pageTitle } from "@/lib/i18n"
import { readLang, type LangParams } from "@/lib/params"

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await readLang(params)
  return { title: pageTitle(lang, getDict(lang).nav.home) }
}

/* The surface itself lives in the layout. */
export default function Home() {
  return null
}
