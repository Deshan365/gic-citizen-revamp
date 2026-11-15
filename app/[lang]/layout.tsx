import type { Metadata } from "next"
import { notFound } from "next/navigation"

import "../globals.css"
import { fontClasses } from "@/lib/fonts"
import { LANGS, isLang } from "@/lib/i18n"
import { LangProvider } from "@/components/gic/lang-context"
import { SiteHeader } from "@/components/site/header"
import { THEME_SCRIPT, ThemeProvider } from "@/components/theme-provider"

export const dynamicParams = false

/* A prototype: no page of it should be indexed. */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  return (
    /* Ask 9: the page language follows the chosen language. */
    <html lang={lang} suppressHydrationWarning className={fontClasses}>
      <head>
        {/* Sets dark before first paint for those who chose it. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <ThemeProvider>
          <LangProvider lang={lang}>
            <SiteHeader />
            <main id="main" className="flex flex-1 flex-col">
              {children}
            </main>
          </LangProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
