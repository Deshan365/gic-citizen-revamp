import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"
import { notFound } from "next/navigation"
import {
  ArrowUpRightIcon,
  ChevronRightIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
} from "lucide-react"

import {
  DEPARTMENTS,
  TOPICS,
  docsOf,
  getDepartment,
  pick,
  servicesOf,
  type Department,
} from "@/lib/catalog"
import { LANGS, getDict, isLang, pageTitle, type Lang } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { SiteFooter } from "@/components/site/footer"
import { AskCard } from "@/components/browse/ask"
import { DepartmentDocs } from "@/components/browse/department-docs"
import {
  Head,
  Page,
  RowList,
  SectionTitle,
  ServiceRow,
  TOPIC_ICON,
} from "@/components/browse/parts"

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
  return { title: pageTitle(lang, pick(department.name, lang).text) }
}

/** Phone, site, address and hours: how to reach the department in person. */
function Contact({
  department,
  lang,
  className,
}: {
  department: Department
  lang: Lang
  className?: string
}) {
  const t = getDict(lang)
  const b = t.browse
  const row = "flex min-h-11 items-start gap-2.5 py-2.5"
  return (
    <section
      aria-label={b.dept.contact}
      className={cn("flex-col rounded-2xl border bg-card px-4 py-2", className)}
    >
      <a
        href={`tel:${department.phone.replace(/\s/g, "")}`}
        className={cn(row, "tabular-nums")}
      >
        <PhoneIcon
          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        {department.phone}
      </a>
      <a
        href={`https://www.${department.site}`}
        target="_blank"
        rel="noreferrer"
        className={row}
      >
        <ArrowUpRightIcon
          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        {department.site}
        <span className="sr-only">{t.chat.newTab}</span>
      </a>
      <p className={row} lang="en">
        <MapPinIcon
          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        <span className="text-pretty">
          <span className="sr-only">{b.dept.address}: </span>
          {department.address}
        </span>
      </p>
      <p className={row} lang="en">
        <ClockIcon
          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        <span className="text-pretty">
          <span className="sr-only">{b.dept.hours}: </span>
          {department.hours}
        </span>
      </p>
    </section>
  )
}

export default async function DepartmentPage({ params }: Props) {
  const { lang, department } = await read(params)
  const t = getDict(lang)
  const b = t.browse
  const name = pick(department.name, lang)
  const services = servicesOf(department.id)
  const docs = docsOf(department.id)
  const topics = TOPICS.filter(
    (topic) =>
      services.some((s) => s.topic === topic.id) ||
      docs.some((d) => d.topics.includes(topic.id))
  )

  return (
    <>
      <Page>
        <Head
          crumbs={[
            { label: t.nav.home, href: `/${lang}` },
            { label: b.nav.departments, href: `/${lang}/departments` },
            { label: name.text, lang: name.lang },
          ]}
          title={name.text}
          titleLang={name.lang}
          intro={department.summary}
          introLang="en"
        >
          {/* On a phone, how to reach them comes before the lists. */}
          <Contact
            department={department}
            lang={lang}
            className="mt-2 flex lg:hidden"
          />
        </Head>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          <div className="flex min-w-0 flex-col gap-12">
            {services.length ? (
              <section
                aria-labelledby="services"
                className="flex flex-col gap-4"
              >
                <SectionTitle id="services">
                  {b.dept.servicesTitle}
                </SectionTitle>
                <RowList>
                  {services.map((service) => (
                    <ServiceRow
                      key={service.id}
                      service={service}
                      lang={lang}
                    />
                  ))}
                </RowList>
              </section>
            ) : null}

            <section
              aria-labelledby="topics-phone"
              className="flex flex-col gap-2 lg:hidden"
            >
              <h2 id="topics-phone" className="font-medium">
                {b.dept.topics}
              </h2>
              <RowList>
                {topics.map((topic) => {
                  const title = pick(topic.title, lang)
                  const Icon = TOPIC_ICON[topic.id]
                  return (
                    <li key={topic.id}>
                      <Link
                        href={`/${lang}/topics/${topic.id}`}
                        className="group flex min-h-14 items-center gap-3 px-4 py-3 transition-colors duration-150 hover:bg-muted/60"
                      >
                        <Icon
                          className="size-4 shrink-0 text-muted-foreground"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span
                          lang={title.lang}
                          className="min-w-0 flex-1 text-sm font-medium text-pretty"
                        >
                          {title.text}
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

            <section
              id="documents"
              aria-labelledby="documents-title"
              className="flex scroll-mt-24 flex-col gap-4"
            >
              <SectionTitle
                id="documents-title"
                aside={
                  <Link
                    href={`/${lang}/documents?department=${department.id}`}
                    className="inline-flex min-h-11 items-center text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {b.docs.shown(docs.length)}
                  </Link>
                }
              >
                {b.dept.documentsTitle}
              </SectionTitle>
              <Suspense>
                <DepartmentDocs id={department.id} />
              </Suspense>
            </section>
          </div>

          <aside className="flex flex-col gap-8 lg:sticky lg:top-24 lg:row-span-2 lg:self-start">
            <div className="hidden flex-col gap-2 lg:flex">
              <h2 className="font-medium">{b.dept.contact}</h2>
              <Contact department={department} lang={lang} className="flex" />
            </div>
            <section
              aria-labelledby="topics"
              className="hidden flex-col gap-2 lg:flex"
            >
              <h2 id="topics" className="font-medium">
                {b.dept.topics}
              </h2>
              <RowList>
                {topics.map((topic) => {
                  const title = pick(topic.title, lang)
                  const Icon = TOPIC_ICON[topic.id]
                  return (
                    <li key={topic.id}>
                      <Link
                        href={`/${lang}/topics/${topic.id}`}
                        className="group flex min-h-14 items-center gap-3 px-4 py-3 transition-colors duration-150 hover:bg-muted/60"
                      >
                        <Icon
                          className="size-4 shrink-0 text-muted-foreground"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span
                          lang={title.lang}
                          className="min-w-0 flex-1 text-sm font-medium text-pretty"
                        >
                          {title.text}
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
          </aside>

          {/* Last on a phone, after the topics; under the documents on desktop. */}
          <div className="lg:col-start-1">
            <AskCard
              title={b.dept.ask}
              body={b.home.askBody}
              placeholder={b.dept.askPlaceholder}
              pageTopic={department.name.en}
            />
          </div>
        </div>
      </Page>
      <SiteFooter lang={lang} />
    </>
  )
}
