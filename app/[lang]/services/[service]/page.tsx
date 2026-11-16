import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowUpRightIcon,
  Building2Icon,
  DownloadIcon,
  PhoneIcon,
} from "lucide-react"

import {
  SERVICES,
  docTitle,
  getDepartment,
  getDoc,
  getService,
  getTopic,
  pick,
  servicesIn,
  type Department,
} from "@/lib/catalog"
import { LANGS, getDict, isLang, pageTitle, type Lang } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { SiteFooter } from "@/components/site/footer"
import { AskCard } from "@/components/browse/ask"
import {
  DocRow,
  FOCUS,
  Head,
  InEnglish,
  Page,
  RowList,
  ServiceRow,
  formatDate,
} from "@/components/browse/parts"

type Props = { params: Promise<{ lang: string; service: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return LANGS.flatMap((lang) => SERVICES.map((s) => ({ lang, service: s.id })))
}

async function read(params: Props["params"]) {
  const { lang, service: id } = await params
  const service = getService(id)
  if (!isLang(lang) || !service) notFound()
  return { lang, service }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, service } = await read(params)
  return { title: pageTitle(lang, pick(service.title, lang).text) }
}

function Block({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section aria-labelledby={id} className="flex scroll-mt-24 flex-col gap-3">
      <h2 id={id} className="text-xl font-medium tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  )
}

/** Who runs the service and how to reach them. */
function RunBy({
  department,
  lang,
  className,
}: {
  department: Department
  lang: Lang
  className?: string
}) {
  const t = getDict(lang)
  const dept = pick(department.name, lang)
  return (
    <section
      aria-label={t.browse.service.runBy}
      className={cn(
        "flex flex-col gap-2 rounded-2xl border bg-card p-4",
        className
      )}
    >
      <p className="text-sm text-muted-foreground">{t.browse.service.runBy}</p>
      <Link
        href={`/${lang}/departments/${department.id}`}
        lang={dept.lang}
        className="flex items-start gap-2 font-medium text-pretty underline-offset-4 hover:underline"
      >
        <Building2Icon
          className="mt-0.5 size-4 shrink-0"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        {dept.text}
      </Link>
      <div className="flex flex-wrap gap-x-5 text-sm lg:flex-col">
        <a
          href={`tel:${department.phone.replace(/\s/g, "")}`}
          className="inline-flex min-h-11 items-center gap-2 tabular-nums"
        >
          <PhoneIcon
            className="size-4 text-muted-foreground"
            aria-hidden="true"
          />
          {department.phone}
        </a>
        <a
          href={`https://www.${department.site}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center gap-2"
        >
          <ArrowUpRightIcon
            className="size-4 text-muted-foreground"
            aria-hidden="true"
          />
          {department.site}
          <span className="sr-only">{t.chat.newTab}</span>
        </a>
      </div>
    </section>
  )
}

export default async function ServicePage({ params }: Props) {
  const { lang, service } = await read(params)
  const t = getDict(lang)
  const b = t.browse
  const title = pick(service.title, lang)
  const summary = pick(service.summary, lang)
  const topic = getTopic(service.topic)!
  const topicTitle = pick(topic.title, lang)
  const department = getDepartment(service.department)!
  const docs = service.docs.map((id) => getDoc(id)!)
  const related = servicesIn(service.topic).filter((s) => s.id !== service.id)
  const form = service.needs
    .map((n) => (n.doc ? getDoc(n.doc) : undefined))
    .find((d) => d?.type === "form")
  const feeDoc = service.fee.doc ? getDoc(service.fee.doc) : undefined

  const facts: [string, React.ReactNode, boolean][] = [
    [b.service.apply, b.service.applyWays[service.apply], false],
    [b.service.timeLabel, service.time, true],
    [
      b.service.fee,
      <span key="fee" className="flex flex-col gap-0.5">
        <span className="whitespace-pre-line">{service.fee.text}</span>
        {feeDoc ? (
          <Link
            href={`/${lang}/documents/${feeDoc.id}`}
            lang={lang}
            className="w-fit text-sm font-normal text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            {b.doc.seeFees}
          </Link>
        ) : null}
      </span>,
      true,
    ],
  ]

  const sections = [
    ["audience", b.service.audience],
    ["steps", b.service.steps],
    ["needs", b.service.needs],
    ["where", b.service.where],
    ["sources", b.service.sources],
  ] as const

  return (
    <>
      <Page>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div className="flex min-w-0 flex-col gap-10">
            <Head
              crumbs={[
                { label: t.nav.home, href: `/${lang}` },
                { label: b.nav.services, href: `/${lang}/services` },
                {
                  label: topicTitle.text,
                  href: `/${lang}/topics/${topic.id}`,
                  lang: topicTitle.lang,
                },
                { label: title.text, lang: title.lang },
              ]}
              title={title.text}
              titleLang={title.lang}
              intro={summary.text}
              introLang={summary.lang}
            >
              {/* The four things people check first, before reading the steps. */}
              <dl className="mt-4 grid overflow-hidden rounded-2xl border bg-card sm:grid-cols-3">
                {facts.map(([term, value, english], i) => (
                  <div
                    key={term}
                    className={cn(
                      "flex flex-col gap-1 p-4",
                      i > 0 && "border-t sm:border-s sm:border-t-0"
                    )}
                  >
                    <dt className="text-sm text-muted-foreground">{term}</dt>
                    <dd
                      lang={english ? "en" : undefined}
                      className="font-medium text-pretty"
                    >
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm text-muted-foreground">
                {b.service.checkedOn(formatDate(service.checked, lang))}{" "}
                {b.service.estimate}
              </p>
              {form ? (
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/${lang}/documents/${form.id}`}
                    className={cn(
                      "inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 font-medium text-primary-foreground transition-[scale,background-color] duration-150 ease-out hover:bg-(--gold-300) active:scale-[0.97]",
                      FOCUS
                    )}
                  >
                    <DownloadIcon className="size-4" aria-hidden="true" />
                    <span lang={docTitle(form, lang).lang}>
                      {b.service.getForm(
                        docTitle(form, lang).text.split(":")[0]
                      )}
                    </span>
                  </Link>
                </div>
              ) : null}
            </Head>
            <InEnglish lang={lang} />
            <div lang="en" className="flex flex-col gap-10">
              <Block id="audience" title={b.service.audience}>
                <p className="text-pretty">{service.audience}</p>
              </Block>

              <Block id="steps" title={b.service.steps}>
                <ol className="flex flex-col gap-3">
                  {service.steps.map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span
                        className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-medium tabular-nums"
                        aria-hidden="true"
                      >
                        {i + 1}
                      </span>
                      <span className="pt-0.5 text-pretty">{step}</span>
                    </li>
                  ))}
                </ol>
              </Block>

              <Block id="needs" title={b.service.needs}>
                <ul className="flex flex-col gap-2">
                  {service.needs.map((need) => (
                    <li key={need.text} className="flex gap-3">
                      <span
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-foreground/60"
                        aria-hidden="true"
                      />
                      {need.doc ? (
                        <Link
                          href={`/${lang}/documents/${need.doc}`}
                          className="inline-flex min-h-7 items-center underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground"
                        >
                          {need.text}
                        </Link>
                      ) : (
                        <span className="text-pretty">{need.text}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </Block>

              <Block id="where" title={b.service.where}>
                <p className="text-pretty">{service.where}</p>
              </Block>
            </div>

            {/* On a phone the department sits with the guide, before the sources. */}
            <RunBy department={department} lang={lang} className="lg:hidden" />

            <Block id="sources" title={b.service.sources}>
              <p className="-mt-1 text-sm text-muted-foreground">
                {b.service.sourcesSub}
              </p>
              <RowList>
                {docs.map((doc) => (
                  <DocRow key={doc.id} doc={doc} lang={lang} showDepartment={false} exclude={service.id} />
                ))}
              </RowList>
            </Block>

            <AskCard
              title={b.service.ask}
              body={b.service.askBody}
              placeholder={b.service.askPlaceholder}
              pageTopic={service.title.en}
              chatTopic={service.chatTopic}
              quick={Boolean(service.chatTopic)}
            />
          </div>

          <aside className="flex flex-col gap-8 lg:sticky lg:top-24 lg:self-start">
            <RunBy
              department={department}
              lang={lang}
              className="hidden lg:flex"
            />
            <nav
              aria-labelledby="on-this-page"
              className="hidden flex-col gap-2 lg:flex"
            >
              <h2
                id="on-this-page"
                className="text-sm font-medium text-muted-foreground"
              >
                {b.service.onThisPage}
              </h2>
              <ul className="flex flex-col border-s">
                {sections.map(([id, label]) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="-ms-px inline-flex min-h-9 items-center border-s border-transparent ps-3 text-sm text-muted-foreground transition-colors duration-150 hover:border-foreground hover:text-foreground"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {related.length ? (
              <section
                aria-labelledby="related"
                className="flex flex-col gap-3"
              >
                <h2
                  id="related"
                  className="text-sm font-medium text-muted-foreground"
                >
                  {b.service.related}
                </h2>
                <RowList>
                  {related.map((s) => (
                    <ServiceRow key={s.id} service={s} lang={lang} />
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
