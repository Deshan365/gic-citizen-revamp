"use client"

import { useRouter } from "next/navigation"
import { MessageCircleQuestionIcon } from "lucide-react"

import type { TopicId } from "@/lib/content"
import { setHandoff } from "@/lib/handoff"
import { Composer, TOUCH } from "@/components/gic/chat"
import { useLang, useT } from "@/components/gic/lang-context"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

/**
 * Ask 10: the same Prompt Input, embedded on a topic page. It shows which
 * topic it already knows and carries that topic into the chat.
 */
export function AskAboutPage({ pageTopic }: { pageTopic: string }) {
  const lang = useLang()
  const t = useT()
  const router = useRouter()
  return (
    <section
      aria-labelledby="ask-heading"
      className="flex flex-col gap-3 rounded-2xl border bg-secondary/60 p-4 dark:bg-card"
    >
      <div className="flex flex-wrap items-center gap-2">
        <h2 id="ask-heading" className="font-semibold">
          {t.departments.askHeading}
        </h2>
        <Badge variant="outline" className="max-w-full bg-card">
          <span className="truncate">
            {t.chat.topic}: <span lang="en">{pageTopic}</span>
          </span>
        </Badge>
      </div>
      <Composer
        placeholder={t.departments.askPlaceholder}
        onSend={(text) => {
          setHandoff({ text, pageTopic })
          router.push(`/${lang}/chat`)
        }}
      />
    </section>
  )
}

/** A service row hands its own question to the chat. */
export function AskServiceButton({
  service,
  topic,
}: {
  service: string
  topic?: TopicId
}) {
  const lang = useLang()
  const t = useT()
  const router = useRouter()
  return (
    <Button
      variant="outline"
      className={`${TOUCH} h-auto shrink-0 bg-card py-2 whitespace-normal`}
      onClick={() => {
        setHandoff({ text: service, intent: topic, pageTopic: service, topic })
        router.push(`/${lang}/chat`)
      }}
    >
      <MessageCircleQuestionIcon data-icon="inline-start" />
      {t.departments.askThis}
    </Button>
  )
}
