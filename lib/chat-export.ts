/** What goes into a downloaded answer or an exported chat. */

import { getDict, type Lang } from "@/lib/i18n"
import type { Reply } from "@/lib/assistant"
import type { PdfBlock, PdfDoc } from "@/lib/chat-pdf"

export type Exchange = { question?: string; reply: Reply; stopped?: boolean }

const LOCALE: Record<Lang, string> = { en: "en-GB", si: "si-LK", ta: "ta-LK" }

function blocks(
  { question, reply, stopped }: Exchange,
  lang: Lang
): PdfBlock[] {
  const t = getDict(lang)
  const out: PdfBlock[] = []
  if (question) {
    out.push(
      { kind: "label", text: t.chat.you },
      { kind: "question", text: question }
    )
  }
  out.push({ kind: "label", text: t.chat.assistant })
  if (reply.kind === "clarify") {
    out.push({ kind: "text", text: reply.question })
    return out
  }
  out.push({ kind: "text", text: reply.text })
  if (reply.kind === "notfound") out.push({ kind: "text", text: reply.hint })
  if (reply.kind === "answer") {
    reply.facts?.forEach(([label, text]) =>
      out.push({ kind: "fact", label, text })
    )
    if (reply.facts?.length && reply.steps?.length)
      out.push({ kind: "note", text: "" })
    reply.steps?.forEach((text, i) =>
      out.push({ kind: "step", n: i + 1, text })
    )
    if (reply.sample) out.push({ kind: "note", text: t.chat.sample })
    const { title, href } = reply.source
    out.push({ kind: "label", text: t.chat.source })
    out.push({ kind: "link", text: title, href: webAddress(href) })
  }
  if (stopped) out.push({ kind: "note", text: t.chat.stoppedNote })
  return out
}

/** A full address, or none: a link inside a file cannot be relative. */
function webAddress(href: string) {
  if (href.startsWith("#")) return undefined
  try {
    const url = new URL(href, window.location.origin)
    return /^https?:$/.test(url.protocol) ? url.href : undefined
  } catch {
    return undefined
  }
}

export function chatDocument(exchanges: Exchange[], lang: Lang): PdfDoc {
  const t = getDict(lang)
  const date = new Date().toLocaleString(LOCALE[lang], {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Colombo",
  })
  return {
    lang,
    title: t.chat.title,
    subtitle: `${t.site.name} · ${date}`,
    blocks: exchanges.flatMap((e, i): PdfBlock[] => [
      ...(i ? [{ kind: "rule" } as const] : []),
      ...blocks(e, lang),
    ]),
    footer: t.chat.howBody[1],
  }
}

/** gic-answer-2026-12-03.pdf: plain letters, so any phone can save it. */
export function fileName(kind: "answer" | "chat") {
  const day = new Date().toLocaleDateString("en-CA", {
    timeZone: "Asia/Colombo",
  })
  return `gic-${kind}-${day}.pdf`
}
