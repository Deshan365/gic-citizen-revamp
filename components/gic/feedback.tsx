"use client"

/**
 * Thumbs up and down under an answer, after america.gov's pattern:
 * a thumb fills when chosen and a small thank-you opens from it. "Share more
 * feedback" turns that same pop-up into a short form: a comment for a good
 * answer, a reason and a comment for a bad one. Feedback is kept in this
 * browser session only, since the prototype has no server.
 */

import * as React from "react"
import { Popover } from "@base-ui/react/popover"
import { ThumbsDownIcon, ThumbsUpIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useT } from "@/components/gic/lang-context"

type Vote = "up" | "down"

const REASONS = ["wrongAnswer", "unclear", "personal", "notAsked", "other"] as const
type Reason = (typeof REASONS)[number]

type Draft = { reason: Reason | null; comment: string }
const EMPTY: Draft = { reason: null, comment: "" }

const STORE = "gic-feedback"

function save(entry: { answer: string; vote: Vote; reason?: Reason; comment?: string }) {
  try {
    const list = JSON.parse(sessionStorage.getItem(STORE) ?? "[]")
    list.push({ ...entry, at: new Date().toISOString() })
    sessionStorage.setItem(STORE, JSON.stringify(list))
  } catch {
    /* storage can be blocked: the thank-you still shows */
  }
}

/* A quiet 44 px circle around a 16 px icon. Once chosen, the icon fills and
   its cuff line is cut out in the circle's own colour. */
const THUMB =
  "group/thumb inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-[background-color,color,scale] duration-150 ease-out hover:bg-accent hover:text-foreground active:scale-[0.96] aria-pressed:bg-muted aria-pressed:text-accent-text aria-pressed:hover:bg-accent"

const THUMB_ICON =
  "size-4 group-aria-pressed/thumb:fill-current group-aria-pressed/thumb:[&>path:last-of-type]:stroke-muted group-aria-pressed/thumb:group-hover/thumb:[&>path:last-of-type]:stroke-accent"

export const SURFACE =
  "border border-border bg-popover text-popover-foreground shadow-[0_10px_40px_rgb(40_28_0/0.08)] dark:border-white/10 dark:bg-neutral-800 dark:shadow-[0_8px_24px_rgb(0_0_0/0.5),0_0_0_1px_rgb(0_0_0/0.4)]"

export function AnswerFeedback({ answerId }: { answerId: string }) {
  const t = useT()
  const [vote, setVote] = React.useState<Vote | null>(null)
  const [open, setOpen] = React.useState<Vote | null>(null)
  /* Kept here, so a comment survives the pop-up being dismissed by accident. */
  const [drafts, setDrafts] = React.useState<Record<Vote, Draft>>({ up: EMPTY, down: EMPTY })

  /* The side is picked once, by room, and kept: the pop-up grows when it turns
     into the form, and must not jump to another side when it does. */
  const [side, setSide] = React.useState<"top" | "bottom">("top")

  function choose(next: Vote, thumb: HTMLElement) {
    if (vote === next) {
      setVote(null)
      setOpen(null)
      return
    }
    const box = thumb.getBoundingClientRect()
    setSide(box.top >= window.innerHeight - box.bottom ? "top" : "bottom")
    setVote(next)
    save({ answer: answerId, vote: next })
    setOpen(next)
  }

  return (
    <div role="group" aria-label={t.chat.feedback.helps} className="flex items-center gap-1">
      {(["up", "down"] as const).map((kind) => (
        <Popover.Root
          key={kind}
          open={open === kind}
          onOpenChange={(next) => {
            if (!next) setOpen(null)
          }}
        >
          <Popover.Trigger
            aria-label={kind === "up" ? t.chat.feedback.good : t.chat.feedback.bad}
            aria-pressed={vote === kind}
            onClick={(e) => choose(kind, e.currentTarget)}
            className={THUMB}
          >
            {kind === "up" ? (
              <ThumbsUpIcon className={THUMB_ICON} aria-hidden="true" />
            ) : (
              <ThumbsDownIcon className={THUMB_ICON} aria-hidden="true" />
            )}
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner
              side={side}
              collisionAvoidance={{ side: "shift", align: "shift", fallbackAxisSide: "none" }}
              align="start"
              sideOffset={10}
              collisionPadding={16}
              className="z-50"
            >
              <Popover.Popup
                className={cn(
                  SURFACE,
                  "max-h-[var(--available-height)] w-[22rem] max-w-[calc(100vw-2rem)] origin-[var(--transform-origin)] overflow-y-auto overscroll-contain rounded-[2rem] p-5 outline-none",
                  /* Opens from the thumb: from 80% and faint, 180 ms. */
                  "transition-[opacity,scale] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[ending-style]:scale-[0.96] data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[starting-style]:scale-[0.8] data-[starting-style]:opacity-[0.35] motion-reduce:data-[ending-style]:scale-100 motion-reduce:data-[starting-style]:scale-100"
                )}
              >
                <FeedbackPanel
                  kind={kind}
                  draft={drafts[kind]}
                  onDraft={(draft) => setDrafts((all) => ({ ...all, [kind]: draft }))}
                  onSend={(draft) => {
                    save({
                      answer: answerId,
                      vote: kind,
                      reason: draft.reason ?? undefined,
                      comment: draft.comment.trim() || undefined,
                    })
                    setDrafts((all) => ({ ...all, [kind]: EMPTY }))
                  }}
                  onClose={() => setOpen(null)}
                />
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      ))}
    </div>
  )
}

/** The pop-up's inside: the thank-you, then the form, then the confirmation. */
function FeedbackPanel({
  kind,
  draft,
  onDraft,
  onSend,
  onClose,
}: {
  kind: Vote
  draft: Draft
  onDraft: (draft: Draft) => void
  onSend: (draft: Draft) => void
  onClose: () => void
}) {
  const t = useT()
  const f = t.chat.feedback
  const id = React.useId()
  const [step, setStep] = React.useState<"thanks" | "form" | "sending" | "sent">("thanks")
  const formRef = React.useRef<HTMLFormElement>(null)
  const closeRef = React.useRef<HTMLButtonElement>(null)
  const ready = draft.reason !== null || draft.comment.trim() !== ""
  const asking = step === "form" || step === "sending"

  /* The control just used has gone, so focus moves on with the content. */
  React.useEffect(() => {
    if (step === "form")
      formRef.current?.querySelector<HTMLElement>("input, textarea")?.focus({ preventScroll: true })
    if (step === "sent") closeRef.current?.focus({ preventScroll: true })
  }, [step])

  /* The draft was saved on Submit; these only pace what is shown. */
  React.useEffect(() => {
    if (step === "sending") {
      const timer = window.setTimeout(() => setStep("sent"), 700)
      return () => window.clearTimeout(timer)
    }
    if (step === "sent") {
      const timer = window.setTimeout(onClose, 1800)
      return () => window.clearTimeout(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- onClose is new each render and must not restart the timer
  }, [step])

  return (
    <>
      {/* The close button sits 6 px inside the corner, so its circle follows
          the pop-up's curve; the title shares its centre line. */}
      <div className="-me-3.5 -mt-3.5 flex items-center justify-between gap-3">
        <Popover.Title id={`${id}-title`} className="text-base font-medium">
          {asking ? (kind === "up" ? f.helpful : f.wrong) : step === "sent" ? f.sent : f.thanks}
        </Popover.Title>
        <Popover.Close
          ref={closeRef}
          aria-label={f.close}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-[background-color,color,scale] duration-150 ease-out hover:bg-accent hover:text-foreground active:scale-[0.96] dark:hover:bg-white/10"
        >
          <XIcon className="size-4" aria-hidden="true" />
        </Popover.Close>
      </div>
      {step === "thanks" ? (
        <Popover.Description className="-mt-1.5 text-sm text-muted-foreground">{f.helps}</Popover.Description>
      ) : null}

      <p role="status" className="sr-only">
        {step === "sending" ? f.sending : step === "sent" ? f.sent : ""}
      </p>

      {step === "thanks" ? (
        <button
          type="button"
          onClick={() => setStep("form")}
          className="mt-4 inline-flex min-h-11 w-fit items-center rounded-full bg-muted px-4 text-sm font-medium transition-[background-color,scale] duration-150 ease-out hover:bg-accent active:scale-[0.96] dark:bg-white/10 dark:hover:bg-white/15"
        >
          {f.more}
        </button>
      ) : null}

      {asking ? (
        <form
          ref={formRef}
          className="mt-1 flex flex-col transition-opacity duration-200 ease-out starting:opacity-0"
          onSubmit={(e) => {
            e.preventDefault()
            if (!ready || step !== "form") return
            setStep("sending")
            onSend(draft)
          }}
        >
          {kind === "down" ? (
            /* One reason per line, easy to scan in every language. The rows
               reach past the text, so each circle lines up with the title. */
            <fieldset aria-labelledby={`${id}-title`} className="-mx-3 mb-4 min-w-0">
              {REASONS.map((reason) => (
                <label
                  key={reason}
                  className="flex min-h-11 cursor-pointer items-center gap-3 rounded-[1.375rem] px-3 py-2 text-[0.9375rem] transition-[background-color] duration-150 ease-out hover:bg-muted has-checked:bg-muted has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-ring dark:hover:bg-white/5 dark:has-checked:bg-white/10"
                >
                  <input
                    type="radio"
                    name={`${id}-reason`}
                    value={reason}
                    checked={draft.reason === reason}
                    onChange={() => onDraft({ ...draft, reason })}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className="size-[1.125rem] shrink-0 rounded-full border-[1.5px] border-muted-foreground peer-checked:border-[5.5px] peer-checked:border-foreground"
                  />
                  {f.reasons[reason]}
                </label>
              ))}
            </fieldset>
          ) : null}
          <label htmlFor={`${id}-comment`} className="mb-1.5 text-sm text-muted-foreground">
            {kind === "down" ? f.commentOptional : f.comment}
          </label>
          <textarea
            id={`${id}-comment`}
            value={draft.comment}
            onChange={(e) => onDraft({ ...draft, comment: e.target.value })}
            maxLength={1000}
            className="field-sizing-content max-h-40 min-h-20 resize-none rounded-[0.75rem] border border-input bg-card px-3.5 py-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring"
          />
          {/* Said before Submit, where it can still change the choice. */}
          <p id={`${id}-audit`} className="mt-4 mb-3 text-[0.8125rem] text-pretty text-muted-foreground">
            {f.audit}
          </p>
          <button
            type="submit"
            aria-describedby={`${id}-audit`}
            aria-disabled={!ready || step !== "form"}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-4 text-[0.9375rem] font-medium text-primary-foreground transition-[background-color,color,scale] duration-150 ease-out active:scale-[0.96] aria-disabled:cursor-not-allowed aria-disabled:bg-muted aria-disabled:text-muted-foreground aria-disabled:active:scale-100 dark:aria-disabled:bg-white/10 dark:aria-disabled:text-neutral-300"
          >
            {step === "sending" ? f.sending : f.submit}
          </button>
        </form>
      ) : null}
    </>
  )
}
