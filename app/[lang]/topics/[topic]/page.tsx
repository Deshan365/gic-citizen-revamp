import type { Metadata } from "next"
import { notFound } from "next/navigation"

import {
  TOPICS,
  docsIn,
  getDepartment,
  getTopic,
  pick,
  servicesIn,
} from "@/lib/catalog"
import { LANGS, getDict, isLang, pageTitle } from "@/lib/i18n"
import { SiteFooter } from "@/components/site/footer"
import {
  DocRow,
  Head,
  Page,
  RowList,
  SectionTitle,
  ServiceRow,
  TOPIC_ICON,
  TopicRow,
} from "@/components/browse/parts"
import Link from "next/link"
import { ChevronRightIcon } from "lucide-react"

import { AskCard } from "@/components/browse/ask"

type Props = { params: Promise<{ lang: string; topic: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return LANGS.flatMap((lang) => TOPICS.map((t) => ({ lang, topic: t.id })))
}

async function read(params: Props["params"]) {
  const { lang, topic: id } = await params
  const topic = getTopic(id)
  if (!isLang(lang) || !topic) notFound()
  return { lang, topic }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, topic } = await read(params)
  return { title: pageTitle(lang, pick(topic.title, lang).text) }
}

export default async function TopicPage({ params }: Props) {
  const { lang, topic } = await read(params)
  const t = getDict(lang)
  const b = t.browse
  const title = pick(topic.title, lang)
  const need = pick(topic.need, lang)
  const services = servicesIn(topic.id)
  const docs = docsIn(topic.id)
  const departments = [
    ...new Set([
      ...services.map((s) => s.department),
      ...docs.map((d) => d.department),
    ]),
  ].map((id) => getDepartment(id)!)
  const Icon = TOPIC_ICON[topic.id]
  /* Topics that share a department with this one come first, then the rest. */
  const shares = (x: (typeof TOPICS)[number]) =>
    servicesIn(x.id).some((s) => departments.some((d) => d.id === s.department))
  const related = TOPICS.filter((x) => x.id !== topic.id)
    .sort((a, z) => Number(shares(z)) - Number(shares(a)))
    .slice(0, 3)

  return (
    <>
      <Page>
        <Head
          crumbs={[
            { label: t.nav.home, href: `/${lang}` },
            { label: b.nav.services, href: `/${lang}/services` },
            { label: title.text, lang: title.lang },
          ]}
          title={title.text}
          titleLang={title.lang}
        >
          <p className="flex items-center gap-2 text-lg text-muted-foreground">
            <Icon className="size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span lang={need.lang}>{need.text}</span>
          </p>
        </Head>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div className="flex min-w-0 flex-col gap-12">
            <section aria-labelledby="services" className="flex flex-col gap-4">
              <SectionTitle
                id="services"
                aside={<span className="text-sm text-muted-foreground">{b.topic.count(services.length)}</span>}
              >
                {b.topic.services}
              </SectionTitle>
              <RowList>
                {services.map((service) => (
                  <ServiceRow key={service.id} service={service} lang={lang} />
                ))}
              </RowList>
            </section>
            <section
              aria-labelledby="documents"
              className="flex flex-col gap-4"
            >
              <SectionTitle
                id="documents"
                aside={
                  <Link
                    href={`/${lang}/documents?topic=${topic.id}`}
                    className="inline-flex min-h-11 items-center text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {b.docs.shown(docs.length)}
                  </Link>
                }
              >
                {b.topic.documents}
              </SectionTitle>
              <RowList>
                {docs.map((doc) => (
                  <DocRow
                    key={doc.id}
                    doc={doc}
                    lang={lang}
                    showDepartment={departments.length > 1}
                  />
                ))}
              </RowList>
            </section>
            <AskCard
              title={b.home.askTitle}
              body={b.home.askBody}
              placeholder={b.dept.askPlaceholder}
              pageTopic={topic.title.en}
            />
          </div>
          <aside className="flex flex-col gap-8 lg:sticky lg:top-24 lg:self-start">
            <section aria-labelledby="departments" className="flex flex-col gap-3">
              <h2 id="departments" className="font-medium">
                {b.topic.departments}
              </h2>
              <RowList>
                {departments.map((d) => {
                  const name = pick(d.name, lang)
                  return (
                    <li key={d.id}>
                      <Link
                        href={`/${lang}/departments/${d.id}`}
                        className="group flex min-h-14 items-center gap-3 px-4 py-3 transition-colors duration-150 hover:bg-muted/60"
                      >
                        <span lang={name.lang} className="min-w-0 flex-1 text-sm font-medium text-pretty">
                          {name.text}
                        </span>
                        <ChevronRightIcon
                          className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  )
                })}
              </RowList>
            </section>
            <section aria-labelledby="related-topics" className="flex flex-col gap-3">
              <h2 id="related-topics" className="font-medium">
                {b.dept.relatedTopics}
              </h2>
              <RowList>
                {related.map((x) => (
                  <TopicRow key={x.id} topic={x} lang={lang} count={servicesIn(x.id).length} />
                ))}
              </RowList>
            </section>
          </aside>
        </div>
      </Page>
      <SiteFooter lang={lang} />
    </>
  )
}
