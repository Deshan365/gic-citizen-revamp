import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { DEPARTMENTS, getDepartment } from "@/lib/content"
import { LANGS, getDict, isLang, pageTitle } from "@/lib/i18n"
import { AskAboutPage, AskServiceButton } from "@/components/site/ask-about"
import { SiteFooter } from "@/components/site/footer"
import { PageHead } from "@/components/site/page-head"

type Props = { params: Promise<{ lang: string; id: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return LANGS.flatMap((lang) => DEPARTMENTS.map((d) => ({ lang, id: d.id })))
}

async function read(params: Props["params"]) {
  const { lang, id } = await params
  const department = getDepartment(id)
  if (!isLang(lang) || !department) notFound()
  return { lang, department }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, department } = await read(params)
  return { title: pageTitle(lang, department.name) }
}

export default async function DepartmentPage({ params }: Props) {
  const { lang, department } = await read(params)
  const t = getDict(lang)
  return (
    <>
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-8">
        <PageHead
          crumbs={[
            { label: t.nav.home, href: `/${lang}` },
            { label: t.nav.departments, href: `/${lang}/departments` },
            { label: department.name, lang: "en" },
          ]}
          title={department.name}
          titleLang="en"
          intro={department.summary}
          introLang="en"
        />
        <AskAboutPage pageTopic={department.name} />
        <section aria-labelledby="services-heading" className="flex flex-col gap-4">
          <h2 id="services-heading" className="text-xl font-semibold">
            {t.departments.services}
          </h2>
          <ul className="flex flex-col gap-3">
            {department.services.map((service) => (
              <li
                key={service.title}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-4"
              >
                <div lang="en" className="flex min-w-0 flex-col gap-1">
                  <h3 className="font-semibold">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.summary}</p>
                </div>
                <AskServiceButton service={service.title} topic={service.topic} />
              </li>
            ))}
          </ul>
        </section>
      </div>
      <SiteFooter lang={lang} />
    </>
  )
}
