import type { Metadata } from "next"

import { getDict, pageTitle } from "@/lib/i18n"
import { readLang, type LangParams } from "@/lib/params"
import { DepartmentList } from "@/components/site/department-list"
import { SiteFooter } from "@/components/site/footer"
import { PageHead } from "@/components/site/page-head"

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await readLang(params)
  return { title: pageTitle(lang, getDict(lang).nav.departments) }
}

export default async function Departments({ params }: LangParams) {
  const lang = await readLang(params)
  const t = getDict(lang)
  return (
    <>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8">
        <PageHead
          crumbs={[{ label: t.nav.home, href: `/${lang}` }, { label: t.nav.departments }]}
          title={t.departments.h1}
          intro={t.departments.sub}
        />
        {lang !== "en" ? (
          <p className="text-sm text-muted-foreground">{t.departments.englishContent}</p>
        ) : null}
        <DepartmentList />
      </div>
      <SiteFooter lang={lang} />
    </>
  )
}
