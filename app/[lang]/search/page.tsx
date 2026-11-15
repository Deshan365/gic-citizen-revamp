import type { Metadata } from "next"
import { Suspense } from "react"

import { getDict, pageTitle } from "@/lib/i18n"
import { readLang, type LangParams } from "@/lib/params"
import { SiteFooter } from "@/components/site/footer"
import { Results } from "@/components/browse/results"
import { Head, Page } from "@/components/browse/parts"
import { SearchField } from "@/components/browse/search-field"

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await readLang(params)
  return { title: pageTitle(lang, getDict(lang).browse.search.h1) }
}

export default async function SearchPage({ params }: LangParams) {
  const lang = await readLang(params)
  const t = getDict(lang)
  return (
    <>
      <Page className="gap-8">
        <Head
          crumbs={[
            { label: t.nav.home, href: `/${lang}` },
            { label: t.browse.search.h1 },
          ]}
          title={t.browse.search.h1}
        >
          <Suspense>
            <SearchField lang={lang} />
          </Suspense>
        </Head>
        <Suspense>
          <Results />
        </Suspense>
      </Page>
      <SiteFooter lang={lang} />
    </>
  )
}
