import { notFound } from "next/navigation"

import { isLang, type Lang } from "@/lib/i18n"

export type LangParams = { params: Promise<{ lang: string }> }

export async function readLang(params: Promise<{ lang: string }>): Promise<Lang> {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  return lang
}
