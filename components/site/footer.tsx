import Link from "next/link"
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react"

import { getDict, type Lang } from "@/lib/i18n"

const LINK =
  "inline-flex min-h-8 items-center rounded-md underline-offset-4 hover:underline outline-none focus-visible:ring-3 focus-visible:ring-ring/30"

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = getDict(lang)
  return (
    <footer data-print="hide" className="mt-auto border-t bg-card text-sm">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="flex flex-col gap-1">
          <p className="font-semibold">{t.site.name}</p>
          <p className="text-muted-foreground">{t.site.country}</p>
        </div>
        <nav aria-label={t.footer.quick} className="flex flex-col">
          <h2 className="mb-1 font-semibold">{t.footer.quick}</h2>
          <Link className={LINK} href={`/${lang}`}>
            {t.nav.home}
          </Link>
          <Link className={LINK} href={`/${lang}/services`}>
            {t.browse.nav.services}
          </Link>
          <Link className={LINK} href={`/${lang}/documents`}>
            {t.browse.nav.documents}
          </Link>
          <Link className={LINK} href={`/${lang}/departments`}>
            {t.nav.departments}
          </Link>
          <Link className={LINK} href={`/${lang}/about`}>
            {t.nav.about}
          </Link>
          <Link className={LINK} href={`/${lang}/chat`}>
            {t.nav.chat}
          </Link>
        </nav>
        <nav aria-label={t.footer.legal} className="flex flex-col">
          <h2 className="mb-1 font-semibold">{t.footer.legal}</h2>
          <a className={LINK} href="#accessibility">
            {t.footer.accessibility}
          </a>
          <a className={LINK} href="#privacy">
            {t.footer.privacy}
          </a>
        </nav>
        <div className="flex flex-col">
          <h2 className="mb-1 font-semibold">{t.footer.contact}</h2>
          <a className={`${LINK} gap-2 font-semibold`} href="tel:1919">
            <PhoneIcon className="size-4" aria-hidden="true" />
            1919
            <span className="sr-only">, {t.footer.hotline}</span>
          </a>
          <a className={`${LINK} gap-2`} href="mailto:info@gic.gov.lk" lang="en">
            <MailIcon className="size-4" aria-hidden="true" />
            info@gic.gov.lk
          </a>
          <p className="flex gap-2 py-2 text-muted-foreground">
            <MapPinIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {t.footer.address}
          </p>
        </div>
      </div>
      <p className="border-t px-4 py-4 text-center text-muted-foreground">{t.footer.rights}</p>
    </footer>
  )
}
