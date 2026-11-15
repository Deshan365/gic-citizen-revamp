import type { Metadata } from "next"
import { Suspense } from "react"

import { getDict, pageTitle } from "@/lib/i18n"
import { readLang, type LangParams } from "@/lib/params"
import { SiteFooter } from "@/components/site/footer"
import { Library } from "@/components/browse/library"
import { Head, Page } from "@/components/browse/parts"

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await readLang(params)
  return { title: pageTitle(lang, getDict(lang).browse.docs.h1) }
}

export default async function Documents({ params }: LangParams) {
  const lang = await readLang(params)
  const t = getDict(lang)
  return (
    <>
      <Page className="gap-8">
        <Head
          crumbs={[{ label: t.nav.home, href: `/${lang}` }, { label: t.browse.nav.documents }]}
          title={t.browse.docs.h1}
          intro={t.browse.docs.sub}
        />
        <Suspense>
          <Library />
        </Suspense>
      </Page>
      <SiteFooter lang={lang} />
    </>
  )
}
