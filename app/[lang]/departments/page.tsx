import type { Metadata } from "next"

import { getDict, pageTitle } from "@/lib/i18n"
import { readLang, type LangParams } from "@/lib/params"
import { DepartmentList } from "@/components/site/department-list"
import { SiteFooter } from "@/components/site/footer"
import { Head, Page } from "@/components/browse/parts"

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await readLang(params)
  return { title: pageTitle(lang, getDict(lang).browse.dept.h1) }
}

export default async function Departments({ params }: LangParams) {
  const lang = await readLang(params)
  const t = getDict(lang)
  return (
    <>
      <Page className="gap-8">
        <Head
          crumbs={[{ label: t.nav.home, href: `/${lang}` }, { label: t.browse.nav.departments }]}
          title={t.browse.dept.h1}
          intro={t.browse.dept.sub}
        />
        <DepartmentList />
      </Page>
      <SiteFooter lang={lang} />
    </>
  )
}
