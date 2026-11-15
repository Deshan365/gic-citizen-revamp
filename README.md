# GIC Citizen Portal revamp (prototype)

For the full developer handover (routes, how everything works, what to replace for production, known gaps), read [docs/HANDOVER.md](docs/HANDOVER.md).

A clickable rebuild of the staging citizen site against the 18 asks in the
GIC Assistant response guideline. Built with Next.js 16 and shadcn/ui AI
Elements. The palette is monochrome around the brand gold #FFC700 (generated
by `scripts/palette.mjs`), set in Google Sans. The motion between the landing
and the chat follows america.gov's assistant: the landing dissolves while the
question box travels to the dock, and New chat carries it back.

    pnpm install
    pnpm dev --port 3700

Open http://localhost:3700 for the language gate, or go straight to `/en`,
`/si` or `/ta`.

## What is real and what is mocked

- The interface, states, keyboard behaviour and page titles are real.
- Answers are scripted in `lib/assistant.ts` and `lib/content.ts`. Nothing
  calls the staging API. Service wording is illustrative, not official.
- Sinhala and Tamil interface strings in `lib/i18n.ts` are drafts and need a
  native-speaker review.
- The header shows the national emblem (public/emblem.svg, from Wikimedia Commons).

## Questions that trigger each state

| State | Ask this |
| --- | --- |
| Opening | Open `/en/chat` |
| Answer | "How do I renew my passport?" |
| Waiting | Any question, for about three seconds |
| Couldn't find it | "How much does it cost?" |
| Off-topic | "Who will win the cricket match?" |
| Unclear question | "How do I get a certificate?" |
| English-only source | The passport question on `/si/chat` |
| Ask from a page | Any department page, then "Ask about this service" |

## Where things live

- `app/globals.css`: the gold and neutral ramps, semantic tokens and all the
  motion (view transitions, message entrance, streamed words).
- `components/gic/chat.tsx`: the AI Elements compositions, one per ask.
- `components/gic/assistant.tsx`: the landing, the live thread and the move
  between them.
- `components/gic/feedback.tsx`: thumbs up and down, the thank-you popover and
  the feedback form (kept in the browser session only).
- `lib/pii.ts`: the in-browser check for personal details in a question.
- `cook/`: the brief, shot list and round log of the design iteration.
- `components/site/`: header, footer and page pieces.
