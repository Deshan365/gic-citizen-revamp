import Link from "next/link"
import { ChevronRightIcon } from "lucide-react"

/** Breadcrumb, heading with the gold rule, and an optional intro line. */
export function PageHead({
  crumbs,
  title,
  titleLang,
  intro,
  introLang,
}: {
  crumbs: { label: string; href?: string; lang?: string }[]
  title: string
  titleLang?: string
  intro?: string
  introLang?: string
}) {
  return (
    <div className="flex flex-col gap-4">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-sm">
          {crumbs.map((crumb, i) => (
            <li key={crumb.label} className="flex items-center gap-1" lang={crumb.lang}>
              {i > 0 ? (
                <ChevronRightIcon className="size-4 text-muted-foreground" aria-hidden="true" />
              ) : null}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="inline-flex min-h-11 items-center rounded-md text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/30"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-medium">
                  {crumb.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <h1 lang={titleLang} className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h1>
      <span className="h-1 w-14 rounded-full bg-primary" aria-hidden="true" />
      {intro ? (
        <p lang={introLang} className="max-w-2xl text-lg text-pretty text-muted-foreground">
          {intro}
        </p>
      ) : null}
    </div>
  )
}
