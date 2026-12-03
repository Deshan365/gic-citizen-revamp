"use client"

/**
 * The landing and the chat, as one surface with two modes.
 *
 * The question box is the same element in both. On the landing it sits in
 * the top edge of the image; in chat it is docked under the thread. Sending
 * the first question switches the mode inside a view transition, so the
 * browser carries the box from one place to the other while the greeting and
 * image leave and the thread arrives.
 */

import * as React from "react"
import { flushSync } from "react-dom"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createPortal } from "react-dom"
import { ArrowDownIcon, FileDownIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  chips,
  reply as getReply,
  replyText,
  starterChips,
  type Chip,
  type Context,
  type Intent,
  type Reply,
} from "@/lib/assistant"
import { chatDocument, fileName, type Exchange } from "@/lib/chat-export"
import { takeHandoff } from "@/lib/handoff"
import type { Lang } from "@/lib/i18n"
import { useLang, useT } from "@/components/gic/lang-context"
import { HEADER_ACTIONS_ID } from "@/components/site/header"
import { PrivacyLinks } from "@/components/gic/info-dialogs"
import { AnswerFeedback } from "@/components/gic/feedback"
import { splitWords, useStream, Words } from "@/components/gic/stream"
import {
  AnswerActions,
  AnswerDetails,
  AnswerText,
  AssistantMessage,
  CitizenMessage,
  Clarify,
  Composer,
  HelpLine,
  SourceLink,
  Suggestions,
  TOUCH,
  useDownload,
  Waiting,
  type Phase,
} from "@/components/gic/chat"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"

type Mode = "hero" | "chat"

/* `live` marks messages added during this visit: they rise into place.
   Messages restored from an earlier visit are simply there. */
type Turn =
  | { id: string; role: "citizen"; text: string; intent?: Intent; live?: boolean }
  | {
      id: string
      role: "assistant"
      reply: Reply
      live?: boolean
      /** Still arriving word by word. */
      streaming?: boolean
      /** The citizen stopped it part-way. */
      stopped?: boolean
    }

type Stored = { turns: Turn[]; ctx: Context; pageTopic: string | null }

const KEY = "gic-chat"
/* Thinking, then searching, then writing: one step at a time, one line. */
const THINK_MS = 900
const SEARCH_MS = 1300
const WRITE_MS = 1300

let counter = 0
const uid = () => `${Date.now().toString(36)}-${counter++}`

/** Runs a state change inside a view transition where the browser has one. */
function transition(update: () => void): ViewTransition | undefined {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (!document.startViewTransition || reduced) {
    update()
    return undefined
  }
  const vt = document.startViewTransition(() => flushSync(update))
  if (process.env.NODE_ENV !== "production") {
    /* Lets the still-render harness pause and step through the move. */
    ;(window as unknown as { __vt?: ViewTransition }).__vt = vt
  }
  return vt
}

/** The citizen's question that the reply at this place answers. */
function questionBefore(turns: Turn[], index: number) {
  const before = turns[index - 1]
  return before?.role === "citizen" ? before.text : undefined
}

/* The PDF code loads only when a citizen asks for a file. */
async function saveExchanges(exchanges: Exchange[], lang: Lang, kind: "answer" | "chat") {
  const { makePdf, saveFile } = await import("@/lib/chat-pdf")
  saveFile(await makePdf(chatDocument(exchanges, lang)), fileName(kind))
}

export function Assistant() {
  const lang = useLang()
  const t = useT()
  const router = useRouter()
  const pathname = usePathname()
  const routeMode: Mode = pathname.endsWith("/chat") ? "chat" : "hero"

  const [mode, setModeState] = React.useState<Mode>(routeMode)
  /* The landing plays its entrance once, on a fresh load. */
  const [entrance, setEntrance] = React.useState(routeMode === "hero")
  const [turns, setTurns] = React.useState<Turn[]>([])
  const [pageTopic, setPageTopic] = React.useState<string | null>(null)
  const [phase, setPhase] = React.useState<null | Phase>(null)
  const [ready, setReady] = React.useState(false)
  const [confirming, setConfirming] = React.useState(false)
  /* True for the first moments after leaving the landing, so the first
     question waits for the chat to fade in before it rises. */
  const [arriving, setArriving] = React.useState(false)
  /* While the box is docking it travels empty: the typed words fade out and
     the placeholder waits until it lands, so the two never overlap. */
  const [travelling, setTravelling] = React.useState(false)
  /* True just after coming back to the landing from the chat. */
  const [returning, setReturning] = React.useState(false)

  const modeRef = React.useRef<Mode>(routeMode)
  const ctx = React.useRef<Context>({})
  const busy = React.useRef(false)
  const alive = React.useRef(true)
  const started = React.useRef(false)
  const timers = React.useRef<number[]>([])
  const composer = React.useRef<HTMLTextAreaElement>(null)

  const setMode = React.useCallback((next: Mode) => {
    modeRef.current = next
    setModeState(next)
    setEntrance(false)
  }, [])

  /* Back and forward, or a link, changed the route: follow it. */
  React.useEffect(() => {
    if (routeMode === modeRef.current) return
    /* The box travels back empty too, and the starters wait until it has
       landed, so nothing shows through it on the way. */
    transition(() => {
      setMode(routeMode)
      setTravelling(true)
      setReturning(routeMode === "hero")
    })
    const done = window.setTimeout(() => setTravelling(false), 480)
    const back = window.setTimeout(() => setReturning(false), 1200)
    return () => {
      window.clearTimeout(done)
      window.clearTimeout(back)
    }
  }, [routeMode, setMode])

  /* An answer is on its way or still streaming in. */
  const answering = !!phase || turns.some((turn) => turn.role === "assistant" && turn.streaming)

  const ask = React.useCallback(
    (text: string, intent?: Intent) => {
      busy.current = true
      setTurns((prev) => [...prev, { id: uid(), role: "citizen", text, intent, live: true }])
      setPhase("thinking")
      timers.current.push(
        window.setTimeout(() => {
          if (alive.current) setPhase("searching")
        }, THINK_MS),
        window.setTimeout(() => {
          if (alive.current) setPhase("writing")
        }, THINK_MS + SEARCH_MS),
        window.setTimeout(() => {
          if (!alive.current) return
          const out = getReply(text, lang, ctx.current, intent)
          ctx.current = out.ctx
          busy.current = false
          setTurns((prev) => [
            ...prev,
            { id: uid(), role: "assistant", reply: out.reply, live: true, streaming: true },
          ])
          setPhase(null)
        }, THINK_MS + SEARCH_MS + WRITE_MS)
      )
    },
    [lang]
  )

  const send = React.useCallback(
    (text: string, intent?: Intent, clear?: () => void) => {
      if (busy.current) return
      if (modeRef.current === "hero") {
        /* Claimed now, not inside the transition callback (which runs a frame
           later), so a second Enter or tap cannot start a second move. */
        busy.current = true
        modeRef.current = "chat"
        /* As on america.gov: the landing dissolves, the chat fades in a beat
           later, and the question rises into place inside it. */
        transition(() => {
          setMode("chat")
          setArriving(true)
          setTravelling(true)
          ask(text, intent)
          clear?.()
        })
        window.setTimeout(() => setTravelling(false), 480)
        window.setTimeout(() => setArriving(false), 900)
        router.push(`/${lang}/chat`)
      } else {
        ask(text, intent)
        clear?.()
      }
    },
    [ask, lang, router, setMode]
  )

  /* Restore the conversation, then pick up a question handed over from
     another page. The conversation survives a language switch and a reload. */
  React.useEffect(() => {
    alive.current = true
    if (!started.current) {
      started.current = true
      let stored: Stored | null = null
      try {
        stored = JSON.parse(sessionStorage.getItem(KEY) ?? "null")
      } catch {
        stored = null
      }
      let restored = (stored?.turns ?? []).map((turn) => ({ ...turn, live: false, streaming: false }))
      /* A question left without its answer is asked again. */
      const last = restored[restored.length - 1]
      const unanswered = last?.role === "citizen" ? last : null
      if (unanswered) restored = restored.slice(0, -1)
      ctx.current = stored?.ctx ?? {}
      const handoff = takeHandoff()
      if (handoff?.topic) ctx.current = { topic: handoff.topic }
      setTurns(restored)
      setPageTopic(handoff?.pageTopic ?? stored?.pageTopic ?? null)
      setReady(true)
      if (handoff) ask(handoff.text, handoff.intent)
      else if (unanswered) ask(unanswered.text, unanswered.intent)
    }
    return () => {
      alive.current = false
    }
  }, [ask])

  React.useEffect(() => {
    if (!ready) return
    try {
      const stored: Stored = { turns, ctx: ctx.current, pageTopic }
      sessionStorage.setItem(KEY, JSON.stringify(stored))
    } catch {
      /* storage can be blocked: the chat still works for this visit */
    }
  }, [turns, pageTopic, ready])

  /* Ask 15: closing the tab with a conversation open asks first. */
  React.useEffect(() => {
    if (turns.length === 0) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener("beforeunload", warn)
    return () => window.removeEventListener("beforeunload", warn)
  }, [turns.length])

  /* Stop the answer that is on its way: before it starts, nothing arrives;
     part-way through, it stays as far as it got. */
  function stop() {
    timers.current.forEach((id) => window.clearTimeout(id))
    timers.current = []
    busy.current = false
    setPhase(null)
    setTurns((prev) =>
      prev.map((turn) =>
        turn.role === "assistant" && turn.streaming
          ? { ...turn, streaming: false, stopped: true }
          : turn
      )
    )
    composer.current?.focus()
  }

  const finishStream = React.useCallback((id: string) => {
    setTurns((prev) =>
      prev.map((turn) =>
        turn.id === id && turn.role === "assistant" ? { ...turn, streaming: false } : turn
      )
    )
  }, [])

  /* A new chat starts back on the landing. The thread clears inside the same
     move that carries the box up, so the empty chat never shows on its own. */
  function newChat() {
    timers.current.forEach((id) => window.clearTimeout(id))
    timers.current = []
    busy.current = false
    ctx.current = {}
    modeRef.current = "hero"
    setConfirming(false)
    transition(() => {
      setTurns([])
      setPageTopic(null)
      setPhase(null)
      setMode("hero")
      setTravelling(true)
      setReturning(true)
    })
    window.setTimeout(() => setTravelling(false), 480)
    window.setTimeout(() => setReturning(false), 1200)
    /* Replace, so Back does not land on the emptied chat. */
    router.replace(`/${lang}`)
    /* The dialog hands focus back to the page; the question box takes it. */
    window.setTimeout(() => composer.current?.focus({ preventScroll: true }), 0)
  }

  const pick = (chip: Chip) => {
    send(chip.label, chip.intent)
    /* With a mouse or keyboard, typing continues in the box. On a phone the
       keyboard would open over the thread, so focus stays where it is. */
    if (window.matchMedia("(pointer: fine)").matches) {
      composer.current?.focus({ preventScroll: true })
    }
  }

  const hero = mode === "hero"
  /* The header's action slot, once the page is in the browser. */
  const headerSlot = React.useSyncExternalStore(
    () => () => {},
    () => document.getElementById(HEADER_ACTIONS_ID),
    () => null
  )
  const newChatSlot = hero ? null : headerSlot
  const exportChat = React.useCallback(
    () =>
      saveExchanges(
        turns.flatMap((turn, i) =>
          turn.role === "assistant"
            ? [{ question: questionBefore(turns, i), reply: turn.reply, stopped: turn.stopped }]
            : []
        ),
        lang,
        "chat"
      ),
    [turns, lang]
  )
  const exporting = useDownload(exportChat)
  const canExport = turns.some((turn) => turn.role === "assistant")
  /* Only the newest question is a scroll anchor. Older anchors would pull
     the thread back to them when the waiting line is swapped for the answer. */
  /* The first question in a thread is not anchored: the view simply follows
     its answer down. Later questions are lifted to the top of the view, with
     their answers growing under them. */
  const citizens = turns.filter((turn) => turn.role === "citizen")
  const anchorId = citizens.length > 1 ? citizens[citizens.length - 1].id : undefined
  /* In chat, starters sit above the box only while the thread is empty;
     after that, each reply carries its own follow-ups under it. */
  const suggestions =
    !phase && turns.length === 0 ? { label: t.chat.starters, items: starterChips(lang) } : null
  const starters = starterChips(lang)

  return (
    <section
      aria-label={t.chat.title}
      data-mode={mode}
      className={cn(
        "flex flex-col",
        hero
          ? "min-h-[calc(100dvh-var(--header-h))]"
          : "h-[calc(100dvh-var(--header-h))] min-h-96 print:h-auto"
      )}
    >
      {hero ? (
        <div
          key="intro"
          className="mx-auto mt-auto flex w-full max-w-[50rem] flex-col items-center gap-3 px-4 pt-10 pb-14 text-center"
        >
          <h1
            className={cn(
              "text-[clamp(2.5rem,7vw,3.75rem)] leading-[1.08] font-medium tracking-[-0.035em] text-balance",
              lang !== "en" && "text-[clamp(2rem,7vw,3.25rem)] leading-[1.3] tracking-normal",
              entrance && "enter-rise"
            )}
          >
            {t.home.greeting}
          </h1>
          <p
            style={{ "--i": 1 } as React.CSSProperties}
            className={cn(
              "max-w-xl text-base text-pretty text-muted-foreground sm:text-lg",
              entrance && "enter-rise"
            )}
          >
            {t.home.sub}
          </p>
        </div>
      ) : (
        <div
          key="thread"
          className="flex min-h-0 flex-1 flex-col"
        >
          <h1 className="sr-only">{t.chat.title}</h1>
          {newChatSlot
            ? createPortal(
                <>
                {canExport ? (
                  <Button
                    variant="ghost"
                    aria-label={t.chat.exportChat}
                    title={t.chat.exportChat}
                    disabled={answering || exporting.state === "working"}
                    className={`${TOUCH} min-w-11 shrink-0 rounded-full px-3 text-[0.9375rem] font-medium`}
                    onClick={exporting.run}
                  >
                    <FileDownIcon data-icon="inline-start" className="size-5" strokeWidth={1.75} />
                    {/* Tamil labels are the longest. Beside the sections this one
                        never fits, so there it stays an icon. */}
                    <span className={cn("hidden", lang !== "ta" && "2xl:inline")}>
                      {t.chat.exportChat}
                    </span>
                  </Button>
                ) : null}
                <Button
                  variant="ghost"
                  aria-label={t.chat.newChat}
                  title={t.chat.newChat}
                  style={{ viewTransitionName: "gic-newchat" }}
                  className={`${TOUCH} min-w-11 shrink-0 rounded-full px-3 text-[0.9375rem] font-medium`}
                  onClick={() => {
                    /* Ask first only when there is a conversation to lose. */
                    if (turns.length) setConfirming(true)
                    else newChat()
                  }}
                >
                  <PlusIcon data-icon="inline-start" className="size-5" strokeWidth={1.75} />
                  {/* In Tamil the label waits for room beside the sections. */}
                  <span className={cn("hidden sm:inline", lang === "ta" && "lg:max-[87rem]:hidden")}>
                    {t.chat.newChat}
                  </span>
                </Button>
                </>,
                newChatSlot
              )
            : null}

          <p role="status" className="px-4 text-center text-sm text-muted-foreground">
            {exporting.state === "failed" ? t.chat.downloadFailed : ""}
          </p>
          <div className="min-h-0 flex-1">
            <MessageScrollerProvider autoScroll>
              <MessageScroller>
                <MessageScrollerViewport
                  aria-label={t.chat.conversation}
                  tabIndex={0}
                  /* The scroller places the thread itself. The browser's own scroll
                     anchoring fought it on every streamed line (the view bounced
                     22 px down and back), so it is off here. */
                  className="scroll-fade-t [overflow-anchor:none] motion-safe:scroll-smooth"
                >
                  <MessageScrollerContent className="mx-auto w-full max-w-[50rem] gap-6 px-4 pt-6 pb-4">
                    {pageTopic ? (
                      <MessageScrollerItem>
                        <p className="text-sm text-muted-foreground">
                          {t.chat.topic}: <span lang="en" className="text-foreground">{pageTopic}</span>
                        </p>
                      </MessageScrollerItem>
                    ) : null}
                    {turns.map((turn, i) => (
                      <MessageScrollerItem
                        key={turn.id}
                        messageId={turn.id}
                        scrollAnchor={turn.id === anchorId}
                        style={arriving ? ({ "--message-delay": "140ms" } as React.CSSProperties) : undefined}
                        /* Each item clips to its own box (content-visibility), so the
                           box reaches into the column's padding: room for the
                           feedback buttons' circles and focus rings.
                           Questions rise in; answers arrive by streaming. */
                        className={cn(
                          "-mx-4 -mb-1.5 px-4 pb-1.5",
                          turn.live && turn.role === "citizen" && "message-in"
                        )}
                      >
                        {turn.role === "citizen" ? (
                          <CitizenMessage>
                            {turn.text}
                          </CitizenMessage>
                        ) : (
                          <ReplyView
                            id={turn.id}
                            question={questionBefore(turns, i)}
                            live={!!turn.live}
                            stopped={!!turn.stopped}
                            onStreamEnd={finishStream}
                            reply={turn.reply}
                            open={!phase && i === turns.length - 1}
                            onPick={pick}
                          />
                        )}
                      </MessageScrollerItem>
                    ))}
                    {phase ? (
                      <MessageScrollerItem
                        /* After the landing, the status arrives once the question has risen in. */
                        style={arriving ? ({ "--message-delay": "320ms" } as React.CSSProperties) : undefined}
                        className={cn(arriving && "message-in")}
                      >
                        <Waiting phase={phase} />
                      </MessageScrollerItem>
                    ) : null}
                  </MessageScrollerContent>
                </MessageScrollerViewport>
                <MessageScrollerButton className="size-11">
                  <ArrowDownIcon />
                  <span className="sr-only">{t.chat.scrollEnd}</span>
                </MessageScrollerButton>
              </MessageScroller>
            </MessageScrollerProvider>
          </div>
        </div>
      )}

      {/* The dock. On the landing it sits centred under the greeting; in chat
          it is the bottom bar. Same width in both, so the move never stretches. */}
      <div
        key="dock-wrap"
        data-print="hide"
        className={cn(
          "mx-auto w-full max-w-[50rem] px-4",
          hero ? "mb-auto pb-[max(2.5rem,12vh)]" : "dock pt-2 pb-1"
        )}
      >
        <div
          key="dock"
          style={hero ? ({ "--i": 2 } as React.CSSProperties) : undefined}
          className={cn("flex flex-col gap-5", hero && entrance && "enter-rise")}
        >
          {!hero && suggestions ? (
            <Suggestions
              key="suggestions"
              label={suggestions.label}
              items={suggestions.items}
              onPick={pick}
            />
          ) : null}
          <div key="composer" style={{ viewTransitionName: "gic-composer" }}>
            <Composer
              ref={composer}
              busy={answering}
              onStop={stop}
              quiet={travelling}
              examples={hero ? starters.map((chip) => chip.label) : undefined}
              onSend={(text, clear) => {
                send(text, undefined, clear)
                return "handled"
              }}
            />
          </div>
        </div>
        {!hero ? (
          <PrivacyLinks
            key="privacy"
            className="privacy-line flex items-center justify-center gap-1.5 pt-1 text-xs text-muted-foreground"
          />
        ) : null}
        {hero ? (
          <div
            key="starters"
            style={{ "--i": returning ? 7 : 3 } as React.CSSProperties}
            className={cn("pt-5", (entrance || returning) && "enter-rise")}
          >
            <Suggestions
              label={t.chat.starters}
              items={starters}
              onPick={pick}
              className="mx-0 flex-wrap justify-center overflow-visible px-0 [&_button]:shrink [&_button]:whitespace-normal"
            />
          </div>
        ) : null}
      </div>

      <AlertDialog open={confirming} onOpenChange={setConfirming}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.chat.newChatTitle}</AlertDialogTitle>
            <AlertDialogDescription>{t.chat.newChatBody}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className={TOUCH}>{t.chat.keep}</AlertDialogCancel>
            <AlertDialogAction className={TOUCH} onClick={newChat}>
              {t.chat.startNew}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  )
}

/** Follow-up questions under the newest reply, stacked, after america.gov. */
function FollowUps({ items, label, onPick }: { items: Chip[]; label: string; onPick: (chip: Chip) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-col items-start gap-2 pt-1">
      {items.map((chip, i) => (
        <button
          key={chip.intent}
          type="button"
          style={{ "--i": i } as React.CSSProperties}
          onClick={() => onPick(chip)}
          className="enter-rise inline-flex min-h-11 max-w-full items-center rounded-full border border-border px-4 py-2 text-start text-sm text-foreground transition-[background-color,scale] duration-150 ease-out hover:bg-accent active:scale-[0.98]"
        >
          {chip.label}
        </button>
      ))}
    </div>
  )
}

function ReplyView({
  id,
  question,
  reply,
  live,
  stopped,
  onStreamEnd,
  open,
  onPick,
}: {
  id: string
  /** What the citizen asked, for the downloaded file. */
  question?: string
  reply: Reply
  /** Added during this visit, so it streams in. */
  live: boolean
  stopped: boolean
  onStreamEnd: (id: string) => void
  /** True while this is the newest message and still waiting on the citizen. */
  open: boolean
  onPick: (chip: Chip) => void
}) {
  const lang = useLang()
  const t = useT()

  const download = React.useCallback(
    () => saveExchanges([{ question, reply, stopped }], lang, "answer"),
    [question, reply, stopped, lang]
  )

  /* Everything that streams, as words, in reading order. */
  const parts = React.useMemo(() => {
    if (reply.kind === "answer") {
      return {
        text: splitWords(reply.text),
        hint: [] as string[],
        steps: (reply.steps ?? []).map(splitWords),
        facts: reply.facts?.length ?? 0,
      }
    }
    if (reply.kind === "notfound") {
      return { text: splitWords(reply.text), hint: splitWords(reply.hint), steps: [], facts: 0 }
    }
    if (reply.kind === "offtopic") {
      return { text: splitWords(reply.text), hint: [], steps: [], facts: 0 }
    }
    return { text: [], hint: [], steps: [], facts: 0 }
  }, [reply])
  /* Each fact row counts as three words of streaming time. */
  const FACT = 3
  const factsAt = parts.text.length
  const stepsAt = factsAt + parts.facts * FACT
  const stepStarts = parts.steps.reduce<number[]>(
    (starts, step, i) => [...starts, i === 0 ? stepsAt : starts[i - 1] + parts.steps[i - 1].length],
    []
  )
  const hintAt = parts.text.length
  const total =
    stepsAt + parts.steps.reduce((n, step) => n + step.length, 0) + parts.hint.length
  const { count, done } = useStream(total, live, stopped)
  React.useEffect(() => {
    if (done && live) onStreamEnd(id)
  }, [done, id, live, onStreamEnd])
  const followUps = (items: Chip[]) =>
    chips(
      lang,
      items.map((chip) => chip.intent)
    )

  if (reply.kind === "answer") {
    return (
      <div className="flex flex-col gap-4">
        <AssistantMessage
          lang={reply.lang}
          footer={
            done ? (
              /* Pulled in so the thumb's glyph, not its 44 px circle, lines up
                 with the answer's left edge. */
              <div className="word-in -ms-3.5 flex flex-wrap items-center gap-1">
                <AnswerFeedback answerId={id} />
                <AnswerActions getText={() => replyText(reply)} onDownload={download} />
              </div>
            ) : null
          }
        >
          <AnswerText>
            <Words words={parts.text} start={0} count={count} />
          </AnswerText>
          {reply.facts?.length && count > factsAt ? (
            <AnswerDetails
              facts={reply.facts}
              className="word-in"
            />
          ) : null}
          {parts.steps.length && count > stepsAt ? (
            <ol className="flex max-w-[65ch] list-decimal flex-col gap-1 ps-5 leading-relaxed">
              {parts.steps.map((words, i) =>
                count > stepStarts[i] ? (
                  <li key={i} className="word-in">
                    <Words words={words} start={stepStarts[i]} count={count} />
                  </li>
                ) : null
              )}
            </ol>
          ) : null}
          {done && reply.sample ? (
            <p lang={lang} className="word-in text-sm text-muted-foreground">
              {t.chat.sample}
            </p>
          ) : null}
          {done ? (
            <div lang={lang} className="word-in">
              <SourceLink {...reply.source} />
            </div>
          ) : null}
        </AssistantMessage>
        {done && open ? (
          <FollowUps label={t.chat.followUps} items={followUps(reply.followUps)} onPick={onPick} />
        ) : null}
      </div>
    )
  }

  if (reply.kind === "notfound") {
    return (
      <div className="flex flex-col gap-4">
        <AssistantMessage>
          <AnswerText>
            <Words words={parts.text} start={0} count={count} />
          </AnswerText>
          {count > hintAt ? (
            <AnswerText>
              <Words words={parts.hint} start={hintAt} count={count} />
            </AnswerText>
          ) : null}
          {done ? (
            <div className="word-in flex flex-col gap-1">
              <Link
                href={
                  reply.department
                    ? `/${lang}/departments/${reply.department.id}`
                    : `/${lang}/departments`
                }
                lang={reply.department ? "en" : undefined}
                className="inline-flex min-h-11 w-fit items-center rounded-lg font-medium underline underline-offset-4"
              >
                {reply.department?.name ?? t.chat.allDepartments}
              </Link>
              <HelpLine />
            </div>
          ) : null}
        </AssistantMessage>
        {done && open ? (
          <FollowUps label={t.chat.rephrases} items={followUps(reply.rephrases)} onPick={onPick} />
        ) : null}
      </div>
    )
  }

  if (reply.kind === "offtopic") {
    return (
      <div className="flex flex-col gap-4">
        <AssistantMessage>
          <AnswerText>
            <Words words={parts.text} start={0} count={count} />
          </AnswerText>
        </AssistantMessage>
        {done && open ? (
          <FollowUps label={t.chat.examples} items={followUps(reply.examples)} onPick={onPick} />
        ) : null}
      </div>
    )
  }

  return (
    <AssistantMessage>
      {open ? (
        <Clarify
          question={t.chat.clarify}
          options={chips(
            lang,
            reply.options.map((chip) => chip.intent)
          )}
          onAnswer={onPick}
        />
      ) : (
        <AnswerText>{reply.question}</AnswerText>
      )}
    </AssistantMessage>
  )
}
