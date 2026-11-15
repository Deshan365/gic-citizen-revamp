import type { Metadata } from "next"
import { EyeIcon, FlagIcon } from "lucide-react"

import { getDict, pageTitle } from "@/lib/i18n"
import { readLang, type LangParams } from "@/lib/params"
import { SiteFooter } from "@/components/site/footer"
import { PageHead } from "@/components/site/page-head"

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await readLang(params)
  return { title: pageTitle(lang, getDict(lang).nav.about) }
}

export default async function About({ params }: LangParams) {
  const lang = await readLang(params)
  const t = getDict(lang)
  return (
    <>
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 py-8">
        <PageHead
          crumbs={[{ label: t.nav.home, href: `/${lang}` }, { label: t.nav.about }]}
          title={t.about.h1}
          intro={t.about.sub}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <section className="flex flex-col gap-3 rounded-2xl border bg-card p-6">
            <span className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <FlagIcon className="size-5" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-semibold">{t.about.missionTitle}</h2>
            <p className="leading-relaxed text-muted-foreground">{t.about.mission}</p>
          </section>
          <section className="flex flex-col gap-3 rounded-2xl border bg-card p-6">
            <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
              <EyeIcon className="size-5" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-semibold">{t.about.visionTitle}</h2>
            <p className="leading-relaxed text-muted-foreground">{t.about.vision}</p>
          </section>
        </div>
        <section aria-labelledby="values-heading" className="flex flex-col gap-4">
          <h2 id="values-heading" className="text-xl font-semibold">
            {t.about.valuesTitle}
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {t.about.values.map(([title, body]) => (
              <li key={title} className="rounded-2xl border bg-card p-5">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{body}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <SiteFooter lang={lang} />
    </>
  )
}
