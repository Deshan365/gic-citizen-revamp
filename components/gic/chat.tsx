"use client"

/**
 * GIC Assistant building blocks. Each follows a shadcn/ui AI Elements
 * pattern: Message, Prompt Input, Suggestion, Sources and Task (both on
 * Trace), plus the Questionnaire component.
 * Standing departures from the patterns, for citizens:
 *   1. Every control is at least 44 px tall (ask 11).
 *   2. Message actions are icons, each with its name for screen readers and
 *      on hover.
 *   3. One titled source link stays visible. Only the excerpt collapses.
 */

import * as React from "react"
import {
  ArrowUpIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  FileTextIcon,
  PenLineIcon,
  PhoneIcon,
  SearchIcon,
  SparklesIcon,
  TriangleAlertIcon,
  SquareIcon,
  CircleAlertIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import type { Chip } from "@/lib/assistant"
import type { Lang } from "@/lib/i18n"
import { findPersonal } from "@/lib/pii"

type Notice = "limit" | "personal"
import { useT } from "@/components/gic/lang-context"
import { Badge } from "@/components/ui/badge"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import { Message, MessageContent, MessageFooter } from "@/components/ui/message"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

/** Ask 11: every control is at least 44 px tall. */
export const TOUCH = "min-h-11"

/* ---------- Message pattern ---------- */

export function CitizenMessage({ children }: { children: React.ReactNode }) {
  const t = useT()
  return (
    <Message align="end">
      <MessageContent>
        <span className="sr-only">{t.chat.you}: </span>
        <Bubble
          align="end"
          variant="muted"
        >
          <BubbleContent className="text-base">{children}</BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  )
}

export function AssistantMessage({
  children,
  footer,
  lang,
}: {
  children: React.ReactNode
  footer?: React.ReactNode
  lang?: Lang
}) {
  const t = useT()
  return (
    <Message>
      <MessageContent className="gap-3 text-base" lang={lang}>
        <span className="sr-only">{t.chat.assistant}: </span>
        {children}
        {footer ? (
          <MessageFooter className="flex-wrap gap-1 px-0 text-sm" data-print="hide">
            {footer}
          </MessageFooter>
        ) : null}
      </MessageContent>
    </Message>
  )
}

/** Guideline 1: answer first, in one to three plain sentences. */
export function AnswerText({
  children,
  className,
  style,
}: {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <p style={style} className={cn("max-w-[65ch] leading-relaxed", className)}>
      {children}
    </p>
  )
}

/** Guideline 2 and 3: key facts, then numbered steps with one action each. */
export function AnswerDetails({
  facts,
  steps,
  className,
}: {
  facts?: [string, string][]
  steps?: string[]
  className?: string
}) {
  return (
    <>
      {facts?.length ? (
        <dl
          className={cn(
            "grid w-full max-w-[65ch] grid-cols-[4.5rem_1fr] gap-x-4 gap-y-2 rounded-xl border bg-card p-3 text-sm",
            className
          )}
        >
          {facts.map(([k, v]) => (
            <React.Fragment key={k}>
              <dt className="text-muted-foreground">{k}</dt>
              <dd className="font-medium">{v}</dd>
            </React.Fragment>
          ))}
        </dl>
      ) : null}
      {steps?.length ? (
        <ol className="flex max-w-[65ch] list-decimal flex-col gap-1 ps-5 leading-relaxed">
          {steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      ) : null}
    </>
  )
}

/** Sources pattern (Trace), asks 1 and 2. */
export function SourceLink({
  title,
  titleLang,
  englishOnly,
  excerpt,
  href,
}: {
  title: string
  titleLang?: Lang
  englishOnly?: boolean
  excerpt: React.ReactNode
  href: string
}) {
  const t = useT()
  return (
    <Trace className="gap-0">
      <TraceCollapsible>
        {/* One line: the titled link, its language note, then View source. */}
        <div className="flex flex-wrap items-center gap-x-4">
          <a
            href={href}
            onClick={(e) => {
              if (href.startsWith("#")) e.preventDefault()
            }}
            className="flex min-h-11 items-center rounded-lg text-foreground"
          >
            <TraceLine className="text-foreground">
              <TraceIcon>
                <FileTextIcon />
              </TraceIcon>
              <TraceTitle
                lang={titleLang}
                className="font-medium whitespace-normal underline underline-offset-4"
              >
                {title}
                <span className="sr-only"> {t.chat.newTab}</span>
              </TraceTitle>
              <TraceIcon>
                <ArrowUpRightIcon />
              </TraceIcon>
            </TraceLine>
          </a>
          {englishOnly ? <Badge variant="outline">{t.chat.englishOnly}</Badge> : null}
          <TraceCollapsibleTrigger className="min-h-11">
            <TraceLine>
              <TraceTitle>{t.chat.viewSource}</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
        </div>
        <TraceCollapsibleContent>
          <span lang="en" className="text-sm">
            {excerpt}
          </span>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}

/** Suggestion pattern, asks 3, 4, 5 and 6. The label is the message. */
export function Suggestions({
  items,
  onPick,
  label,
  className,
  onImage = false,
}: {
  items: Chip[]
  onPick: (chip: Chip) => void
  label: string
  className?: string
  /** Solid light chips for sitting on a picture, the same in both themes. */
  onImage?: boolean
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        onImage
          ? /* With the picture: a centred stack on a phone, a centred row above that. */
            "flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center"
          : /* In chat: one scrolling row on a phone, so the thread keeps its height. */
            "no-scrollbar -mx-4 flex scroll-fade-x gap-2 overflow-x-auto overscroll-x-contain px-4 py-0.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0",
        className
      )}
    >
      {items.map((chip) => (
        <Button
          key={chip.intent}
          variant="outline"
          className={cn(
            TOUCH,
            "h-auto shrink-0 bg-card py-2 text-left transition-[background-color,scale] duration-150 ease-out active:not-aria-[haspopup]:translate-y-0 active:scale-[0.97] sm:shrink sm:whitespace-normal",
            onImage &&
              "max-w-full shrink justify-start border-black/10 bg-white px-4 text-neutral-950 shadow-sm whitespace-normal backdrop-blur-md hover:bg-white hover:text-neutral-950 sm:justify-center sm:px-3 dark:border-white/15 dark:bg-black/50 dark:text-white dark:hover:bg-black/70 dark:hover:text-white"
          )}
          onClick={() => onPick(chip)}
        >
          {chip.label}
        </Button>
      ))}
    </div>
  )
}

/** Questionnaire component, ask 7: one clarifying question with options. */
export function Clarify({
  question,
  options,
  onAnswer,
}: {
  question: string
  options: Chip[]
  onAnswer: (chip: Chip) => void
}) {
  const t = useT()
  return (
    <Questionnaire
      className="max-w-md gap-3"
      defaultItem="clarify"
      items={[
        {
          name: "clarify",
          required: true,
          choices: options.map((o) => ({ value: o.intent })),
        },
      ]}
      onSubmit={(event) => {
        event.preventDefault()
        const value = new FormData(event.currentTarget).get("clarify")
        const chip = options.find((o) => o.intent === value)
        if (chip) onAnswer(chip)
      }}
    >
      <QuestionnaireItem name="clarify" required>
        <QuestionnaireTitle className="mb-3">{question}</QuestionnaireTitle>
        <QuestionnaireChoices>
          {options.map((option) => (
            <QuestionnaireChoice key={option.intent} value={option.intent}>
              {option.label}
            </QuestionnaireChoice>
          ))}
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireSubmit className={TOUCH}>{t.chat.continue}</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}

/** Guideline 6, ask 5: how to reach a person. */
export function HelpLine() {
  const t = useT()
  return (
    <Marker className="text-foreground">
      <MarkerIcon>
        <PhoneIcon />
      </MarkerIcon>
      <MarkerContent>
        <a href="tel:1919" className="inline-flex min-h-11 items-center gap-1 rounded-sm no-underline">
          {t.chat.help}
          <span className="font-semibold underline underline-offset-3">1919</span>
        </a>
      </MarkerContent>
    </Marker>
  )
}

/** Makes a file, and says so when it cannot. */
export function useDownload(make: () => Promise<void>) {
  const [state, setState] = React.useState<"idle" | "working" | "failed">("idle")
  const run = React.useCallback(async () => {
    setState("working")
    try {
      await make()
      setState("idle")
    } catch {
      setState("failed")
    }
  }, [make])
  return { state, run }
}

/* The icon that is not showing: copy and its tick cross-fade in place. */
const SWAPPED_OUT = "scale-25 opacity-0 blur-[4px] motion-reduce:scale-100 motion-reduce:blur-none"

/** Message actions, ask 16. Copy and Download are icons, named for tooltips
    and screen readers; Copy turns into a tick and says so. */
export function AnswerActions({
  getText,
  onDownload,
}: {
  getText: () => string
  onDownload: () => Promise<void>
}) {
  const t = useT()
  const [copied, setCopied] = React.useState(false)
  const { state, run } = useDownload(onDownload)
  async function copy() {
    try {
      await navigator.clipboard.writeText(getText())
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard can be blocked: the button simply does not confirm */
    }
  }
  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="size-11 rounded-full bg-clip-border text-muted-foreground hover:bg-accent dark:hover:bg-accent"
        aria-label={t.chat.copy}
        title={t.chat.copy}
        onClick={copy}
      >
        <span className="relative size-4 [&>svg]:absolute [&>svg]:inset-0 [&>svg]:transition-[opacity,scale,filter] [&>svg]:duration-300 [&>svg]:ease-[cubic-bezier(0.2,0,0,1)]">
          <CopyIcon className={copied ? SWAPPED_OUT : undefined} />
          <CheckIcon className={copied ? undefined : SWAPPED_OUT} />
        </span>
      </Button>
      <span role="status" className="sr-only">
        {copied ? t.chat.copied : ""}
      </span>
      <Button
        variant="ghost"
        size="icon"
        className="size-11 rounded-full bg-clip-border text-muted-foreground hover:bg-accent dark:hover:bg-accent"
        aria-label={t.chat.download}
        title={t.chat.download}
        disabled={state === "working"}
        onClick={run}
      >
        <DownloadIcon />
      </Button>
      <span role="status" className="text-sm text-muted-foreground">
        {state === "failed" ? t.chat.downloadFailed : ""}
      </span>
    </>
  )
}


export type Phase = "thinking" | "searching" | "writing"
const PHASES: Phase[] = ["thinking", "searching", "writing"]
const PHASE_ICON = { thinking: SparklesIcon, searching: SearchIcon, writing: PenLineIcon }

/**
 * Task pattern (Trace), asks 8 and 18, on one line: each step takes the place
 * of the one before. The new step rises 6 px out of a 4 px blur over 300 ms,
 * the old one leaves upward in 150 ms, and the icon cross-fades in from a
 * quarter of its size. The running step shimmers, so there is a cue beyond
 * motion. Under reduced motion the steps only cross-fade. Screen readers
 * hear each step once, through the hidden live text.
 */
export function Waiting({ phase }: { phase: Phase }) {
  const t = useT()
  const current = PHASES.indexOf(phase)
  return (
    <div className="text-base">
      <p role="status" aria-live="polite" className="sr-only">
        {t.chat[phase]}
      </p>
      <Trace aria-hidden="true" className="grid">
        {PHASES.map((step, i) => {
          const Icon = PHASE_ICON[step]
          const state = i === current ? "now" : i < current ? "past" : "next"
          return (
            <TraceLine
              key={step}
              data-step={state}
              status={state === "now" ? "running" : undefined}
              className={cn(
                "col-start-1 row-start-1 [transition-property:opacity,translate,filter] ease-[cubic-bezier(0.2,0,0,1)]",
                "data-[step=now]:translate-y-0 data-[step=now]:opacity-100 data-[step=now]:blur-none data-[step=now]:duration-300",
                "data-[step=past]:-translate-y-1.5 data-[step=past]:opacity-0 data-[step=past]:blur-[4px] data-[step=past]:duration-150",
                "data-[step=next]:translate-y-1.5 data-[step=next]:opacity-0 data-[step=next]:blur-[4px] data-[step=next]:duration-0",
                "motion-reduce:translate-y-0! motion-reduce:blur-none!"
              )}
            >
              <TraceIcon>
                <Icon
                  className={cn(
                    "[transition-property:scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:scale-100!",
                    state === "now" ? "scale-100" : "scale-25"
                  )}
                />
              </TraceIcon>
              <TraceTitle>{t.chat[step]}</TraceTitle>
            </TraceLine>
          )
        })}
      </Trace>
    </div>
  )
}

/* ---------- Prompt Input pattern ---------- */

/** Asks 12 and 17: focus returns after sending, and the limit is explained. */
export function Composer({
  onSend,
  onStop,
  placeholder,
  limit = 1000,
  busy = false,
  examples,
  quiet = false,
  ref,
}: {
  /** `clear` empties the box. Call it yourself to time it; otherwise it runs right after. */
  onSend: (text: string, clear: () => void) => void | "handled"
  /** While an answer is on its way, the send button becomes a stop button. */
  onStop?: () => void
  placeholder?: string
  limit?: number
  /** While an answer is on its way, typing stays possible but sending waits. */
  busy?: boolean
  /** Holds the placeholder back, for the moment the box is still travelling. */
  quiet?: boolean
  /** Example questions shown in turn while the box is empty. */
  examples?: string[]
  ref?: React.Ref<HTMLTextAreaElement>
}) {
  const t = useT()
  const fieldId = React.useId()
  const inner = React.useRef<HTMLTextAreaElement>(null)
  React.useImperativeHandle(ref, () => inner.current as HTMLTextAreaElement)
  const [value, setValue] = React.useState("")
  const [focused, setFocused] = React.useState(false)
  /* The tray above the box shows only when there is something to say: the
     question is over the limit, or it looks like it holds personal details.
     The last message stays put while the tray slides away. */
  /* The box stops at the limit; reaching it shows why, it does not block. */
  const atLimit = value.length >= limit
  const over = value.length > limit
  /* Where any personal details sit, so they can be underlined in place. */
  const marks = React.useMemo(() => findPersonal(value), [value])
  const personal = marks.length > 0
  const mirror = React.useRef<HTMLDivElement>(null)
  const notice: Notice | null = atLimit ? "limit" : personal ? "personal" : null
  const [lastNotice, setLastNotice] = React.useState<Notice>("personal")
  if (notice && notice !== lastNotice) setLastNotice(notice)
  const shown = notice ?? lastNotice

  function submit(e?: React.FormEvent) {
    e?.preventDefault()
    const text = value.trim()
    if (!text) {
      /* Send with nothing typed puts the caret in the box. */
      inner.current?.focus()
      return
    }
    if (busy) return
    if (over || personal) {
      /* Too long, or holding personal details: the tray already says why. */
      inner.current?.focus()
      return
    }
    const clear = () => setValue("")
    if (onSend(text, clear) !== "handled") clear()
    inner.current?.focus()
  }

  /* Example questions take turns as the placeholder: fade out, swap, fade in.
     They hold still once the citizen is in the box, after one pass, and under
     reduced motion. */
  /* Examples need the width; a phone shows the plain placeholder. */
  const wide = React.useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia("(min-width: 40rem)")
      query.addEventListener("change", notify)
      return () => query.removeEventListener("change", notify)
    },
    () => window.matchMedia("(min-width: 40rem)").matches,
    () => true
  )
  const count = wide ? (examples?.length ?? 0) : 0
  const [example, setExample] = React.useState(0)
  const [swapping, setSwapping] = React.useState(false)
  React.useEffect(() => {
    if (!count || focused || value) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let shown = 0
    let swap = 0
    const id = window.setInterval(() => {
      if (document.hidden) return
      shown += 1
      setSwapping(true)
      swap = window.setTimeout(() => {
        setExample((i) => (i + 1) % count)
        setSwapping(false)
      }, 200)
      if (shown >= count) window.clearInterval(id)
    }, 3800)
    return () => {
      window.clearInterval(id)
      window.clearTimeout(swap)
      setSwapping(false)
    }
  }, [count, focused, value])

  return (
    <form onSubmit={submit}>
      <label htmlFor={fieldId} className="sr-only">
        {t.composer.label}
      </label>
      <div className="relative">
        {/* The notice tray. It sits behind the top edge of the box and slides
            up from under it; the box itself never moves. */}
        <div
          aria-hidden={!notice}
          className={cn(
            "absolute inset-x-0 bottom-[calc(100%-1.75rem)] rounded-t-[1.75rem] border border-b-0 border-border bg-muted px-5 pt-2.5 pb-[2.375rem] transition-[opacity,translate] duration-200 ease-out",
            notice ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0 duration-150",
            "motion-reduce:translate-y-0"
          )}
        >
          <p
            id={`${fieldId}-notice`}
            role="status"
            className="flex items-center gap-2 text-[0.8125rem] font-medium text-foreground sm:text-sm"
          >
            {shown === "limit" ? (
              <>
                <CircleAlertIcon className="size-4 shrink-0 text-destructive" aria-hidden="true" />
                <span className="min-w-0 flex-1">{notice ? t.composer.limit : ""}</span>
                <span className="shrink-0 text-destructive tabular-nums">
                  {value.length.toLocaleString("en")}/{limit.toLocaleString("en")}
                </span>
              </>
            ) : (
              <>
                <TriangleAlertIcon className="size-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0 flex-1">{notice ? t.composer.privacy : ""}</span>
              </>
            )}
          </p>
        </div>
        <InputGroup className="relative h-auto items-center gap-3 rounded-[1.75rem] border-input bg-card py-2.5 pr-2.5 pl-5 shadow-[0_10px_40px_rgb(40_28_0/0.08)] transition-[box-shadow,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] has-[textarea]:rounded-[1.75rem] dark:shadow-[0_10px_40px_rgb(0_0_0/0.55)]">
          {/* The whole left side is the field: a tap anywhere on it starts typing. */}
          <div
            className="relative flex min-h-11 min-w-0 flex-1 cursor-text flex-col justify-center py-1"
            onClick={() => inner.current?.focus()}
          >
            {/* While personal details are present, the words show from this
                copy underneath, with each detail drawn red and dotted; the
                field above keeps the caret and the selection. */}
            {personal ? (
              <div
                ref={mirror}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1 max-h-40 overflow-hidden text-base leading-7 break-words whitespace-pre-wrap text-foreground"
              >
                {marks.map(([from, to], i) => (
                  <React.Fragment key={from}>
                    {value.slice(i === 0 ? 0 : marks[i - 1][1], from)}
                    <mark className="bg-transparent text-destructive underline decoration-dotted underline-offset-2">
                      {value.slice(from, to)}
                    </mark>
                  </React.Fragment>
                ))}
                {value.slice(marks[marks.length - 1][1])}
                {"\u200b"}
              </div>
            ) : null}
            <InputGroupTextarea
              id={fieldId}
              ref={inner}
              value={value}
              rows={1}
              placeholder={
                examples && count
                  ? t.composer.example(examples[example % count])
                  : (placeholder ?? t.composer.placeholder)
              }
              onScroll={(e) => {
                if (mirror.current) mirror.current.scrollTop = e.currentTarget.scrollTop
              }}
              className={cn(
                "relative max-h-40 min-h-0 flex-none p-0 text-base leading-7 placeholder:transition-colors placeholder:duration-200 md:text-base",
                personal && "text-transparent caret-foreground",
                swapping && "placeholder:text-transparent",
                /* While the box travels the placeholder goes at once, so the
                   view transition never catches it half faded; it fades back
                   in once the box has landed. */
                quiet && "placeholder:text-transparent placeholder:transition-none"
              )}
              aria-invalid={over || undefined}
              maxLength={limit}
              aria-describedby={notice ? `${fieldId}-notice` : undefined}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault()
                  submit()
                }
              }}
            />
          </div>
          {busy && onStop ? (
            <InputGroupButton
              type="button"
              variant="secondary"
              aria-label={t.composer.stop}
              onClick={onStop}
              className="size-12 shrink-0 rounded-full bg-muted text-foreground transition-[scale,background-color] duration-150 ease-out hover:bg-accent active:scale-[0.96] active:not-aria-[haspopup]:translate-y-0"
            >
              <SquareIcon className="size-3.5 fill-current" aria-hidden="true" />
            </InputGroupButton>
          ) : (
            <InputGroupButton
              type="submit"
              variant="default"
              aria-label={t.composer.send}
              aria-disabled={over || personal || undefined}
              data-empty={!value.trim() || undefined}
              data-over={over || personal || undefined}
              className="size-12 shrink-0 rounded-full transition-[scale,background-color,color,opacity] duration-150 ease-out active:scale-[0.96] active:not-aria-[haspopup]:translate-y-0 data-[empty]:bg-muted data-[empty]:text-muted-foreground data-[empty]:active:scale-100 data-[over]:cursor-not-allowed data-[over]:bg-muted data-[over]:text-muted-foreground data-[over]:active:scale-100"
            >
              <ArrowUpIcon className="size-5" strokeWidth={2.25} />
            </InputGroupButton>
          )}
        </InputGroup>
      </div>
    </form>
  )
}
