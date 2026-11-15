import Link from "next/link"
import { LandmarkIcon } from "lucide-react"

import { LANG_LABEL, getDict, type Lang } from "@/lib/i18n"

const ORDER: Lang[] = ["si", "ta", "en"]
const PROMPT: Record<Lang, string> = {
  si: "ඔබ කැමති භාෂාව තෝරන්න",
  ta: "உங்களுக்கு விருப்பமான மொழியைத் தேர்ந்தெடுக்கவும்",
  en: "Select your preferred language",
}

/** The language gate, as on staging: one choice, each in its own script. */
export default function Gate() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-8 bg-background px-4 py-12 text-center text-foreground">
      <span className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <LandmarkIcon className="size-8" aria-hidden="true" />
      </span>
      <h1 className="flex flex-col gap-1 text-2xl font-semibold">
        {ORDER.map((lang) => (
          <span key={lang} lang={lang} className={lang === "en" ? undefined : "text-xl"}>
            {getDict(lang).site.name}
          </span>
        ))}
      </h1>
      <div className="flex flex-col gap-1 text-muted-foreground">
        {ORDER.map((lang) => (
          <p key={lang} lang={lang}>
            {PROMPT[lang]}
          </p>
        ))}
      </div>
      <nav aria-label="Language" className="flex w-full max-w-xs flex-col gap-3">
        {ORDER.map((lang) => (
          <Link
            key={lang}
            href={`/${lang}`}
            lang={lang}
            hrefLang={lang}
            className="flex min-h-14 items-center justify-center rounded-full bg-foreground px-6 text-lg font-semibold text-background outline-none hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {LANG_LABEL[lang]}
          </Link>
        ))}
      </nav>
    </main>
  )
}
