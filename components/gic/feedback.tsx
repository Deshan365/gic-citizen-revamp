"use client"

/**
 * Thumbs up and down under an answer, after america.gov's pattern:
 * a thumb fills when chosen and a small thank-you opens from it; "Share more
 * feedback" opens a short form. Feedback is kept in this browser session
 * only, since the prototype has no server.
 */

import * as React from "react"
import { Dialog } from "@base-ui/react/dialog"
import { Popover } from "@base-ui/react/popover"
import { ThumbsDownIcon, ThumbsUpIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useT } from "@/components/gic/lang-context"

type Vote = "up" | "down"

const STORE = "gic-feedback"

function save(entry: { answer: string; vote: Vote; details?: string }) {
  try {
    const list = JSON.parse(sessionStorage.getItem(STORE) ?? "[]")
    list.push({ ...entry, at: new Date().toISOString() })
    sessionStorage.setItem(STORE, JSON.stringify(list))
  } catch {
    /* storage can be blocked: the thank-you still shows */
  }
}

/* A quiet 44 px circle around a 16 px icon; it fills once chosen. */
const THUMB =
  "inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-[background-color,color,scale] duration-150 ease-out hover:bg-accent hover:text-foreground active:scale-[0.96] aria-pressed:bg-muted aria-pressed:text-accent-text aria-pressed:hover:bg-accent"

export const SURFACE =
  "border border-border bg-popover text-popover-foreground shadow-[0_10px_40px_rgb(40_28_0/0.08)] dark:border-white/10 dark:bg-neutral-800 dark:shadow-[0_8px_24px_rgb(0_0_0/0.5),0_0_0_1px_rgb(0_0_0/0.4)]"

export function AnswerFeedback({ answerId }: { answerId: string }) {
  const t = useT()
  const [vote, setVote] = React.useState<Vote | null>(null)
  const [thanks, setThanks] = React.useState<Vote | null>(null)
  const [form, setForm] = React.useState<Vote | null>(null)

  function choose(next: Vote) {
    if (vote === next) {
      setVote(null)
      setThanks(null)
      return
    }
    setVote(next)
    save({ answer: answerId, vote: next })
    setThanks(next)
  }

  return (
    <div role="group" aria-label={t.chat.feedback.helps} className="flex items-center">
      {(["up", "down"] as const).map((kind) => (
        <Popover.Root
          key={kind}
          open={thanks === kind}
          onOpenChange={(open) => {
            if (!open) setThanks(null)
          }}
        >
          <Popover.Trigger
            aria-label={kind === "up" ? t.chat.feedback.good : t.chat.feedback.bad}
            aria-pressed={vote === kind}
            onClick={() => choose(kind)}
            className={THUMB}
          >
            {kind === "up" ? (
              <ThumbsUpIcon className="size-4" aria-hidden="true" />
            ) : (
              <ThumbsDownIcon className="size-4" aria-hidden="true" />
            )}
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner side="top" align="start" sideOffset={10} className="z-50">
              <Popover.Popup
                className={cn(
                  SURFACE,
                  "flex w-[20rem] max-w-[calc(100vw-2rem)] origin-[var(--transform-origin)] flex-col gap-3 rounded-[2rem] p-4 outline-none",
                  /* Opens from the thumb: from 80% and faint, 180 ms. */
                  "transition-[opacity,scale] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[ending-style]:scale-[0.96] data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[starting-style]:scale-[0.8] data-[starting-style]:opacity-[0.35] motion-reduce:data-[ending-style]:scale-100 motion-reduce:data-[starting-style]:scale-100"
                )}
              >
                <div className="flex items-start justify-between gap-3 ps-1">
                  <div className="flex flex-col gap-0.5 pt-1.5">
                    <Popover.Title className="text-[0.9375rem] font-medium">
                      {t.chat.feedback.thanks}
                    </Popover.Title>
                    <Popover.Description className="text-sm text-muted-foreground">
                      {t.chat.feedback.helps}
                    </Popover.Description>
                  </div>
                  <Popover.Close
                    aria-label={t.chat.feedback.close}
                    className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    <XIcon className="size-4" aria-hidden="true" />
                  </Popover.Close>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setThanks(null)
                    setForm(kind)
                  }}
                  className="inline-flex min-h-11 w-fit items-center rounded-full bg-muted px-4 text-sm font-medium transition-[background-color,scale] duration-150 ease-out hover:bg-accent active:scale-[0.96] dark:bg-white/10 dark:hover:bg-white/15"
                >
                  {t.chat.feedback.more}
                </button>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      ))}
      <FeedbackForm
        kind={form}
        onClose={() => setForm(null)}
        onSend={(details) => save({ answer: answerId, vote: form ?? "up", details })}
      />
    </div>
  )
}

function FeedbackForm({
  kind,
  onClose,
  onSend,
}: {
  kind: Vote | null
  onClose: () => void
  onSend: (details: string) => void
}) {
  const t = useT()
  const fieldId = React.useId()
  const [details, setDetails] = React.useState("")
  const [state, setState] = React.useState<"idle" | "sending" | "sent">("idle")
  /* The title stays put while the dialog closes. */
  const [shown, setShown] = React.useState<Vote>("up")
  if (kind && kind !== shown) setShown(kind)

  function reset() {
    setDetails("")
    setState("idle")
  }

  return (
    <Dialog.Root
      open={kind !== null}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      onOpenChangeComplete={(open) => {
        if (!open) reset()
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/25 backdrop-blur-[4px] dark:bg-black/50 transition-opacity duration-200 ease-out data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup
          className={cn(
            SURFACE,
            "fixed inset-x-0 top-1/2 z-50 mx-auto flex w-[27rem] max-w-[calc(100vw-2rem)] -translate-y-1/2 flex-col gap-4 rounded-[2.5rem] p-6 outline-none",
            "transition-[opacity,scale] duration-200 ease-out data-[ending-style]:scale-[0.96] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.97] data-[starting-style]:opacity-0 motion-reduce:data-[ending-style]:scale-100 motion-reduce:data-[starting-style]:scale-100"
          )}
        >
          <div className="relative flex min-h-11 items-center justify-center px-12">
            <Dialog.Title className="text-center text-[0.9375rem] font-medium">
              {shown === "up" ? t.chat.feedback.helpful : t.chat.feedback.wrong}
            </Dialog.Title>
            <Dialog.Close
              aria-label={t.chat.feedback.close}
              className="absolute end-0 inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <XIcon className="size-4" aria-hidden="true" />
            </Dialog.Close>
          </div>
          {state === "sent" ? (
            <p role="status" className="py-6 text-center text-[0.9375rem]">
              {t.chat.feedback.sent}
            </p>
          ) : (
            <form
              className="flex flex-col gap-3"
              onSubmit={(e) => {
                e.preventDefault()
                if (!details.trim() || state !== "idle") return
                setState("sending")
                window.setTimeout(() => {
                  onSend(details.trim())
                  setState("sent")
                  window.setTimeout(onClose, 1400)
                }, 700)
              }}
            >
              <label htmlFor={fieldId} className="sr-only">
                {t.chat.feedback.details}
              </label>
              <textarea
                id={fieldId}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder={t.chat.feedback.details}
                maxLength={1000}
                className="h-32 resize-none rounded-2xl border border-input bg-card px-4 py-3 text-base outline-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                aria-disabled={!details.trim() || state !== "idle"}
                className="inline-flex h-14 w-full items-center justify-center rounded-full bg-primary text-[0.9375rem] font-medium text-primary-foreground transition-[background-color,color,scale] duration-150 ease-out active:scale-[0.98] aria-disabled:cursor-not-allowed aria-disabled:bg-muted aria-disabled:text-muted-foreground aria-disabled:active:scale-100"
              >
                {state === "sending" ? t.chat.feedback.sending : t.chat.feedback.submit}
              </button>
            </form>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
