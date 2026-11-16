import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRightIcon,
  Building2Icon,
  FileTextIcon,
  SparklesIcon,
} from "lucide-react"

import { DEPARTMENTS, DOCS, SERVICES, TOPICS, servicesIn } from "@/lib/catalog"
import { getDict, pageTitle } from "@/lib/i18n"
import { readLang, type LangParams } from "@/lib/params"
import { cn } from "@/lib/utils"
import { SiteFooter } from "@/components/site/footer"
import {
  FOCUS,
  Head,
  IconWell,
  Page,
  RowList,
  SearchBox,
  SectionTitle,
  ServiceRow,
  TopicRow,
} from "@/components/browse/parts"

export async function generateMetadata({
  params,
}: LangParams): Promise<Metadata> {
  const lang = await readLang(params)
  return { title: pageTitle(lang, getDict(lang).browse.home.h1) }
}

export default async function Services({ params }: LangParams) {
  const lang = await readLang(params)
  const t = getDict(lang)
  const b = t.browse
  const popular = SERVICES.filter((s) => s.popular)

  const shortcut = cn(
    "group flex items-center gap-4 rounded-2xl border bg-card p-4 transition-colors duration-150 hover:bg-muted/60",
    FOCUS
  )

  return (
    <>
      <Page>
        <Head
          crumbs={[
            { label: t.nav.home, href: `/${lang}` },
            { label: b.nav.services },
          ]}
          title={b.home.h1}
          intro={b.home.sub}
        >
          <SearchBox lang={lang} className="mt-3" />
        </Head>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-10">
          <section aria-labelledby="needs" className="flex flex-col gap-4">
            <SectionTitle id="needs">{b.home.needs}</SectionTitle>
            <RowList>
              {TOPICS.map((topic) => (
                <TopicRow
                  key={topic.id}
                  topic={topic}
                  lang={lang}
                  count={servicesIn(topic.id).length}
                />
              ))}
            </RowList>
          </section>

          <section aria-labelledby="popular" className="flex flex-col gap-4">
            <SectionTitle id="popular">{b.home.popular}</SectionTitle>
            <RowList>
              {popular.map((service) => (
                <ServiceRow key={service.id} service={service} lang={lang} />
              ))}
            </RowList>
          </section>
        </div>

        <nav
          aria-label={b.nav.browseLabel}
          className="grid gap-3 md:grid-cols-3"
        >
          <Link href={`/${lang}/documents`} className={shortcut}>
            <IconWell icon={FileTextIcon} />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-medium">{b.home.library}</span>
              <span className="text-sm text-muted-foreground">
                {b.home.librarySub(DOCS.length)}
              </span>
            </span>
            <ArrowRightIcon
              className="size-4 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180"
              aria-hidden="true"
            />
          </Link>
          <Link href={`/${lang}/departments`} className={shortcut}>
            <IconWell icon={Building2Icon} />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-medium">{b.home.az}</span>
              <span className="text-sm text-muted-foreground">
                {b.home.azSub(DEPARTMENTS.length)}
              </span>
            </span>
            <ArrowRightIcon
              className="size-4 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180"
              aria-hidden="true"
            />
          </Link>
          <Link href={`/${lang}`} className={shortcut}>
            <span
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
              aria-hidden="true"
            >
              <SparklesIcon className="size-[1.125rem]" strokeWidth={1.75} />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-medium">{b.home.askTitle}</span>
              <span className="text-sm text-muted-foreground">
                {b.home.askBody}
              </span>
            </span>
            <ArrowRightIcon
              className="size-4 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180"
              aria-hidden="true"
            />
          </Link>
        </nav>
      </Page>
      <SiteFooter lang={lang} />
    </>
  )
}
