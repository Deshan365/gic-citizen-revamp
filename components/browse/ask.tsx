"use client"

/**
 * "Ask about this": the same question box as the chat, on a service,
 * document or department page. The question and the page it came from go to
 * the assistant through the existing hand-off; the chat itself is unchanged.
 */

import { useRouter } from "next/navigation"
import { SparklesIcon } from "lucide-react"

import type { Intent } from "@/lib/assistant"
import type { TopicId } from "@/lib/content"
import { setHandoff } from "@/lib/handoff"
import { Composer } from "@/components/gic/chat"
import { useLang, useT } from "@/components/gic/lang-context"
import { cn } from "@/lib/utils"

export function AskCard({
  title,
  body,
  placeholder,
  pageTopic,
  chatTopic,
  quick: withQuick = false,
  className,
}: {
  title: string
  body: string
  placeholder: string
  /** Shown to the assistant as the page the question came from (English). */
  pageTopic: string
  /** When the chat has sample answers for this service. */
  chatTopic?: TopicId
  /** Offer the chat's own follow-up questions as one-tap chips. */
  quick?: boolean
  className?: string
}) {
  const lang = useLang()
  const t = useT()
  const router = useRouter()

  function go(text: string, intent?: Intent) {
    setHandoff({ text, intent, pageTopic, topic: chatTopic })
    router.push(`/${lang}/chat`)
  }

  /* With sample answers behind it, offer the three follow-ups the chat knows. */
  const quick: Intent[] = chatTopic && withQuick ? ["docs", "where", "fee"] : []

  return (
    <section
      aria-labelledby="ask-about"
      className={cn(
        "flex flex-col gap-4 rounded-3xl border bg-card p-5 sm:p-6",
        className
      )}
    >
      <div className="flex items-start gap-3">
        <span
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
          aria-hidden="true"
        >
          <SparklesIcon className="size-[1.125rem]" strokeWidth={1.75} />
        </span>
        <div className="flex flex-col gap-0.5 pt-0.5">
          <h2 id="ask-about" className="font-medium">
            {title}
          </h2>
          <p className="text-sm text-pretty text-muted-foreground">{body}</p>
        </div>
      </div>
      <Composer placeholder={placeholder} onSend={(text) => go(text)} />
      {quick.length ? (
        <ul className="flex flex-wrap gap-2">
          {quick.map((intent) => (
            <li key={intent}>
              <button
                type="button"
                onClick={() => go(t.intents[intent], intent)}
                className="inline-flex min-h-11 items-center rounded-full border px-4 text-sm transition-[background-color,scale] duration-150 ease-out hover:bg-accent active:scale-[0.97]"
              >
                {t.intents[intent]}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}
