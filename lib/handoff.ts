/**
 * Carries a question from the home page or a topic page into the chat.
 * It goes through sessionStorage, not the URL, so a citizen's question never
 * ends up in browser history or server logs.
 */

import type { Intent } from "@/lib/assistant"
import type { TopicId } from "@/lib/content"

export type Handoff = {
  text: string
  intent?: Intent
  /** Ask 10: the page the citizen asked from. */
  pageTopic?: string
  topic?: TopicId
}

const KEY = "gic-handoff"

export function setHandoff(handoff: Handoff) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(handoff))
  } catch {
    /* storage can be blocked: the chat then opens empty */
  }
}

export function takeHandoff(): Handoff | null {
  try {
    const raw = sessionStorage.getItem(KEY)
    if (!raw) return null
    sessionStorage.removeItem(KEY)
    return JSON.parse(raw) as Handoff
  } catch {
    return null
  }
}
