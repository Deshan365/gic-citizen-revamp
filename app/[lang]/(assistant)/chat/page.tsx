import type { Metadata } from "next"

import { getDict, pageTitle } from "@/lib/i18n"
import { readLang, type LangParams } from "@/lib/params"

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await readLang(params)
  return { title: pageTitle(lang, getDict(lang).chat.title) }
}

/* The surface itself lives in the layout. */
export default function ChatPage() {
  return null
}
