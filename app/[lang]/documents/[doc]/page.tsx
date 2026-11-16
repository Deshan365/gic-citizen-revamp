import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRightIcon, CheckIcon } from "lucide-react"

import {
  DOCS,
  docTitle,
  getDepartment,
  getDoc,
  getTopic,
  pick,
  servicesUsing,
  sourceUrl,
} from "@/lib/catalog"
import { LANGS, LANG_LABEL, getDict, isLang, pageTitle } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { SiteFooter } from "@/components/site/footer"
import { AskCard } from "@/components/browse/ask"
import {
  DOC_ICON,
  DocRow,
  FOCUS,
  Head,
  InEnglish,
  Page,
  RowList,
  SampleNote,
  ServiceRow,
  formatDate,
} from "@/components/browse/parts"

type Props = { params: Promise<{ lang: string; doc: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return LANGS.flatMap((lang) => DOCS.map((d) => ({ lang, doc: d.id })))
}

async function read(params: Props["params"]) {
  const { lang, doc: id } = await params
  const doc = getDoc(id)
  if (!isLang(lang) || !doc) notFound()
  return { lang, doc }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, doc } = await read(params)
  return { title: pageTitle(lang, docTitle(doc, lang).text) }
}

export default async function DocumentPage({ params }: Props) {
  const { lang, doc } = await read(params)
  const t = getDict(lang)
  const b = t.browse
  const title = docTitle(doc, lang)
  const department = getDepartment(doc.department)!
  const dept = pick(department.name, lang)
  const unit = department.units.find((u) => u.id === doc.unit)
  const usedIn = servicesUsing(doc.id)
  const more = DOCS.filter(
    (d) => d.id !== doc.id && d.topics.some((x) => doc.topics.includes(x))
  ).slice(0, 4)
  const Icon = DOC_ICON[doc.type]
  const url = sourceUrl(doc)
  const host = `www.${department.site}`
  const own = doc.versions.some((x) => x.lang === lang)

  /* Type, department and date are already under the title; the card keeps
     only what is not. */
  const details: [string, React.ReactNode][] = [
    [b.doc.firstPublished, formatDate(doc.published, lang)],
    [
      b.doc.unit,
      <Link
        key="u"
        lang="en"
        href={`/${lang}/departments/${department.id}?unit=${doc.unit}#documents`}
        className="underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground"
      >
        {unit?.name}
      </Link>,
    ],
    [
      b.doc.format,
      doc.format === "PDF" && doc.versions[0].pages
        ? b.doc.pages(doc.versions[0].pages)
        : b.doc.web,
    ],
  ]

  /* Rendered twice (main column on a phone, rail on desktop), so it is
     labelled by name rather than by an id. */
  const detailsCard = (
    <section
      aria-label={b.doc.details}
      className="flex flex-col gap-3 rounded-2xl border bg-card p-4"
    >
      <p className="text-sm font-medium text-muted-foreground">
        {b.doc.details}
      </p>
      <dl className="flex flex-col gap-3 text-sm">
        {details.map(([term, value]) => (
          <div key={term} className="flex flex-col gap-0.5">
            <dt className="text-muted-foreground">{term}</dt>
            <dd className="text-pretty">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )

  return (
    <>
      <Page>
        <Head
          crumbs={[
            { label: t.nav.home, href: `/${lang}` },
            { label: b.nav.documents, href: `/${lang}/documents` },
            {
              label: b.typesPlural[doc.type],
              href: `/${lang}/documents?type=${doc.type}`,
            },
            { label: title.text, lang: title.lang },
          ]}
          title={title.text}
          titleLang={title.lang}
          notice={own ? undefined : b.doc.fallback}
        >
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 text-foreground">
              <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
              {b.types[doc.type]}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {doc.updated
                ? `${b.doc.updated} ${formatDate(doc.updated, lang)}`
                : doc.type === "act"
                  ? b.doc.enacted(doc.published.slice(0, 4))
                  : `${b.doc.updated} ${formatDate(doc.published, lang)}`}
            </span>
            <span className="w-full sm:w-auto">
              <span aria-hidden="true" className="me-2 hidden sm:inline">
                ·
              </span>
              <Link
                href={`/${lang}/departments/${department.id}`}
                lang={dept.lang}
                className="underline decoration-foreground/30 underline-offset-4 hover:text-foreground hover:decoration-foreground"
              >
                {dept.text}
              </Link>
            </span>
          </p>
        </Head>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <div className="flex min-w-0 flex-col gap-10">
            <section aria-labelledby="summary" className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <h2 id="summary" className="text-xl font-medium tracking-tight">
                  {b.doc.summary}
                </h2>
                {own ? <InEnglish lang={lang} /> : null}
              </div>
              <p className="-mt-2 text-sm text-pretty text-muted-foreground">
                {b.doc.byGicShort}
              </p>
              <p lang="en" className="text-lg text-pretty">
                {doc.summary}
              </p>
              <h3 className="text-sm font-medium">{b.doc.points}</h3>
              <ul lang="en" className="flex flex-col gap-2.5">
                {doc.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <CheckIcon
                      className="mt-1 size-4 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <span className="text-pretty">{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="versions" className="flex flex-col gap-3">
              <h2 id="versions" className="text-xl font-medium tracking-tight">
                {b.doc.open}
              </h2>
              <ul className="flex flex-col gap-2">
                {doc.versions.map((version) => (
                  <li key={version.lang}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      hrefLang={version.lang}
                      className={cn(
                        "group flex items-center gap-4 rounded-2xl border bg-card p-4 transition-colors duration-150 hover:bg-muted/60",
                        FOCUS
                      )}
                    >
                      <span
                        lang={version.lang}
                        className="flex h-10 w-20 shrink-0 items-center justify-center rounded-full bg-muted text-sm"
                      >
                        {LANG_LABEL[version.lang]}
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span
                          lang={version.lang}
                          className="font-medium text-pretty"
                        >
                          {version.title}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {doc.format === "PDF" && version.pages
                            ? b.doc.pages(version.pages)
                            : b.doc.web}
                          <span aria-hidden="true"> · </span>
                          <span lang="en">{host}</span>
                        </span>
                      </span>
                      <ArrowUpRightIcon
                        className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                      <span className="sr-only">{t.chat.newTab}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="used-in" className="flex flex-col gap-3">
              <h2 id="used-in" className="text-xl font-medium tracking-tight">
                {b.doc.usedIn}
              </h2>
              {usedIn.length ? (
                <RowList>
                  {usedIn.map((service) => (
                    <ServiceRow
                      key={service.id}
                      service={service}
                      lang={lang}
                    />
                  ))}
                </RowList>
              ) : (
                <p className="rounded-2xl border border-dashed px-4 py-3.5 text-pretty text-muted-foreground">
                  {b.doc.reference}
                </p>
              )}
            </section>

            {/* On a phone the facts follow the services. */}
            <div className="lg:hidden">{detailsCard}</div>

            <AskCard
              title={b.doc.ask}
              body={b.doc.askBody}
              placeholder={b.doc.askPlaceholder}
              pageTopic={doc.versions[0].title}
              chatTopic={usedIn.find((s) => s.chatTopic)?.chatTopic}
            />

            <SampleNote>{b.doc.sample}</SampleNote>
          </div>

          <aside className="flex flex-col gap-8 lg:sticky lg:top-24 lg:self-start">
            <div className="hidden lg:block">{detailsCard}</div>

            {more.length ? (
              <section aria-labelledby="more" className="flex flex-col gap-3">
                <h2
                  id="more"
                  className="text-sm font-medium text-muted-foreground"
                >
                  {b.doc.moreIn(
                    pick(getTopic(doc.topics[0])!.title, lang).text
                  )}
                </h2>
                <RowList>
                  {more.map((d) => (
                    <DocRow
                      key={d.id}
                      doc={d}
                      lang={lang}
                      showDepartment={false}
                      compact
                    />
                  ))}
                </RowList>
              </section>
            ) : null}
          </aside>
        </div>
      </Page>
      <SiteFooter lang={lang} />
    </>
  )
}
