"use client"

/**
 * A stand-in for a streamed answer. Words arrive in small bursts, the way a
 * model's tokens do, and each fades in over 150 ms (america.gov's streaming
 * values). Answers restored from an earlier visit show at once.
 */

import * as React from "react"

const BURST_MS = 90
const WORDS_PER_BURST = [2, 3, 4, 3, 5, 2, 4]

export function useStream(total: number, live: boolean, stopped = false) {
  /* Under reduced motion the whole answer arrives at once. */
  const [streams] = React.useState(
    () =>
      live &&
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  /* The first burst is there at once, so the status line hands straight
     over to words with no empty beat between them. */
  const [count, setCount] = React.useState(streams ? Math.min(total, WORDS_PER_BURST[0] + 1) : total)
  React.useEffect(() => {
    if (!streams || stopped) return
    let step = 0
    const id = window.setInterval(() => {
      step += 1
      setCount((c) => {
        const next = Math.min(total, c + WORDS_PER_BURST[step % WORDS_PER_BURST.length])
        if (next >= total) window.clearInterval(id)
        return next
      })
    }, BURST_MS)
    return () => window.clearInterval(id)
  }, [streams, stopped, total])
  return { count, done: count >= total || stopped }
}

export function splitWords(text: string) {
  return text.split(/(?<=\s)/u)
}

/** The words of `words` whose place in the stream (from `start`) has come. */
export function Words({
  words,
  start,
  count,
}: {
  words: string[]
  start: number
  count: number
}) {
  const shown = Math.max(0, Math.min(words.length, count - start))
  return (
    <>
      {words.slice(0, shown).map((word, i) => (
        <span key={i} className="word-in">
          {word}
        </span>
      ))}
    </>
  )
}
