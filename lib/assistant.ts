/**
 * Scripted stand-in for the assistant. It decides which of the reference
 * states a question lands in. How the real system does this is NCINGA's call.
 */

import { TOPICS, getDepartment, type TopicId } from "@/lib/content"
import { getDict, type Dict, type Lang } from "@/lib/i18n"

export type Intent = keyof Dict["intents"]

export type Chip = { label: string; intent: Intent }

export type Reply =
  | {
      kind: "answer"
      lang: Lang
      text: string
      facts?: [string, string][]
      steps?: string[]
      source: {
        title: string
        titleLang: Lang
        englishOnly: boolean
        excerpt: string
        href: string
      }
      followUps: Chip[]
      /** True when the body fell back to English sample content. */
      sample: boolean
    }
  | {
      kind: "notfound"
      text: string
      hint: string
      rephrases: Chip[]
      department?: { id: string; name: string }
    }
  | { kind: "offtopic"; text: string; examples: Chip[] }
  | { kind: "clarify"; question: string; options: Chip[] }

export type Context = { topic?: TopicId }

const RX = {
  offTopic: /cricket|weather|movie|film|song|joke|football|recipe|ක්‍රිකට්|கிரிக்கெட்/i,
  fee: /cost|fee|price|how much|ගාස්තු|මුදල|கட்டண|செலவ/i,
  where: /where|කොහේ|කොහෙ|எங்கே|எங்கு/i,
  docs: /document|what do i need|ලේඛන|ஆவண/i,
  certificate: /certificate|සහතික|சான்றிதழ்/i,
  otherCert: /marriage|death|විවාහ|මරණ|திருமண|இறப்ப/i,
}

const TOPIC_RX: [TopicId, RegExp][] = [
  ["passport", /passport|ගමන් බලපත්‍ර|கடவுச்சீட்ட/i],
  ["birth", /birth|උප්පැන්න|பிறப்ப/i],
  ["nic", /\bnic\b|identity card|හැඳුනුම්පත|அடையாள அட்ட/i],
  ["business", /business|company|ව්‍යාපාර|வணிக/i],
]

const TOPIC_INTENTS: Partial<Record<Intent, TopicId>> = {
  passport: "passport",
  birth: "birth",
  certBirth: "birth",
  nic: "nic",
  business: "business",
}

export function chips(lang: Lang, intents: Intent[]): Chip[] {
  const t = getDict(lang)
  return intents.map((intent) => ({ intent, label: t.intents[intent] }))
}

export function starterChips(lang: Lang): Chip[] {
  return chips(lang, ["passport", "birth", "business"])
}

function notFound(lang: Lang, topic: TopicId | undefined, fee: boolean): Reply {
  const t = getDict(lang)
  const dept = topic ? getDepartment(TOPICS[topic].department ?? "") : undefined
  return {
    kind: "notfound",
    text: fee ? t.chat.notFoundFee : t.chat.notFound,
    hint: t.chat.tryAnother,
    rephrases: topic ? chips(lang, ["docs", "where"]) : starterChips(lang).slice(0, 2),
    department: dept ? { id: dept.id, name: dept.name } : undefined,
  }
}

function answer(lang: Lang, topicId: TopicId, part: "main" | "where" | "docs"): Reply {
  const topic = TOPICS[topicId]
  const localised = lang === "si" ? topic.si : undefined
  const body = localised ?? topic.en
  const localTitle = topic.source[lang]?.title
  return {
    kind: "answer",
    lang: localised || lang === "en" ? lang : "en",
    text: part === "main" ? body.answer : body[part],
    facts: part === "main" ? body.facts : undefined,
    steps: part === "main" ? body.steps : undefined,
    source: {
      title: localTitle ?? topic.source.title,
      titleLang: localTitle ? lang : "en",
      englishOnly: lang !== "en" && !localTitle,
      excerpt: topic.source.excerpt,
      href: "#source",
    },
    followUps: chips(
      lang,
      (["fee", "where", "docs"] as Intent[]).filter((i) => i !== part)
    ),
    sample: lang !== "en" && !localised,
  }
}

export function reply(
  text: string,
  lang: Lang,
  ctx: Context,
  intent?: Intent
): { reply: Reply; ctx: Context } {
  const t = getDict(lang)

  if (!intent && RX.offTopic.test(text)) {
    return {
      ctx,
      reply: {
        kind: "offtopic",
        text: t.chat.offTopic,
        examples: starterChips(lang).slice(0, 2),
      },
    }
  }

  const named =
    (intent && TOPIC_INTENTS[intent]) ??
    (intent ? undefined : TOPIC_RX.find(([, rx]) => rx.test(text))?.[0])
  const topic = named ?? ctx.topic
  const next: Context = { topic }

  const wantsFee = intent === "fee" || (!intent && RX.fee.test(text))
  const wantsWhere = intent === "where" || (!intent && RX.where.test(text))
  const wantsDocs = intent === "docs" || (!intent && RX.docs.test(text))
  const otherCert =
    intent === "certMarriage" || intent === "certDeath" || (!intent && RX.otherCert.test(text))

  if (otherCert) return { ctx: {}, reply: notFound(lang, undefined, false) }
  if (wantsFee) return { ctx: next, reply: notFound(lang, topic, true) }

  if (topic && (named || wantsWhere || wantsDocs)) {
    const part = wantsDocs ? "docs" : wantsWhere ? "where" : "main"
    return { ctx: next, reply: answer(lang, topic, part) }
  }

  if (!intent && RX.certificate.test(text)) {
    return {
      ctx,
      reply: {
        kind: "clarify",
        question: t.chat.clarify,
        options: chips(lang, ["certBirth", "certMarriage", "certDeath"]),
      },
    }
  }

  return { ctx, reply: notFound(lang, undefined, false) }
}

/** Plain text of a reply, for Copy. */
export function replyText(r: Reply): string {
  if (r.kind === "answer") {
    return [
      r.text,
      ...(r.facts ?? []).map(([k, v]) => `${k}: ${v}`),
      ...(r.steps ?? []).map((s, i) => `${i + 1}. ${s}`),
      r.source.title,
    ].join("\n")
  }
  if (r.kind === "clarify") return r.question
  return r.text
}
