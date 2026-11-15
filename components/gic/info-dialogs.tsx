"use client"

/**
 * "Your privacy · How it works" under the docked question box. Each opens a
 * short dialog in place, so the conversation is still there when it closes.
 */

import * as React from "react"
import { Dialog } from "@base-ui/react/dialog"
import { InfoIcon, LockIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useT } from "@/components/gic/lang-context"
import { SURFACE } from "@/components/gic/feedback"

const LINK =
  "inline-flex min-h-11 items-center gap-1.5 rounded-sm transition-colors duration-150 ease-out hover:text-foreground"

export function PrivacyLinks({ className }: { className?: string }) {
  const t = useT()
  return (
    <p className={className}>
      <InfoDialog
        trigger={
          <>
            <LockIcon className="size-3.5" aria-hidden="true" />
            <span className="underline decoration-dotted underline-offset-[3px]">{t.chat.yourPrivacy}</span>
          </>
        }
        title={t.chat.yourPrivacy}
        body={t.chat.privacyBody}
      />
      <span aria-hidden="true">·</span>
      <InfoDialog
        trigger={
          <>
            <InfoIcon className="size-3.5" aria-hidden="true" />
            <span className="underline decoration-dotted underline-offset-[3px]">{t.chat.howItWorks}</span>
          </>
        }
        title={t.chat.howItWorks}
        body={[t.chat.open1, t.chat.open2, ...t.chat.howBody]}
      />
    </p>
  )
}

function InfoDialog({
  trigger,
  title,
  body,
}: {
  trigger: React.ReactNode
  title: string
  body: readonly string[]
}) {
  const t = useT()
  return (
    <Dialog.Root>
      <Dialog.Trigger className={LINK}>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/25 backdrop-blur-[4px] transition-opacity duration-200 ease-out data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 dark:bg-black/50" />
        <Dialog.Popup
          className={cn(
            SURFACE,
            "fixed inset-x-0 top-1/2 z-50 mx-auto flex max-h-[calc(100dvh-2rem)] w-[30rem] max-w-[calc(100vw-2rem)] -translate-y-1/2 flex-col gap-4 overflow-y-auto rounded-[2rem] p-6 outline-none",
            "transition-[opacity,scale] duration-200 ease-out data-[ending-style]:scale-[0.96] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.97] data-[starting-style]:opacity-0 motion-reduce:data-[ending-style]:scale-100 motion-reduce:data-[starting-style]:scale-100"
          )}
        >
          <div className="flex items-center justify-between gap-3">
            <Dialog.Title className="text-lg font-medium tracking-tight">{title}</Dialog.Title>
            <Dialog.Close
              aria-label={t.chat.feedback.close}
              className="-me-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <XIcon className="size-4" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <div className="flex flex-col gap-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
            {body.map((line) => (
              <p key={line} className="text-pretty">
                {line}
              </p>
            ))}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
