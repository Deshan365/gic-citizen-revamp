# Shots

| Shot | Reference | Framing | Take from it |
|---|---|---|---|
| S01 | R01 | Landing, 1440x900, top of page, dark theme | One large greeting, one quiet line, the question box overlapping the top of a rounded media card. Minimal header. Generous dark space. |
| S02 | R03 | Landing, phone width | Same order stacked. Question box inset in the card's top edge. |
| S03 | none | Chat right after the first question, 1440x900 | The question box is the same object, now docked. Thread reads cleanly. |
| S04 | none | Mid-transition frame (about 40% through) | Question box in flight, hero receding, nothing overlapping or jumping. |
| S05 | none | Landing in light theme, 1440x900 | Palette holds up on a light page. |

Motion list from the reference hero: placeholder question cycles on a timer with a soft fade; media changes with it; controls are small and round. The landing-to-chat move in the reference was not observed.
Own motion plan: entrance stagger on load (greeting, line, box, card); cycling placeholder; on send the box travels to the dock as one element while the greeting and card recede and the question lands as the first message; back reverses it.

## Motion study 2 (america.gov, 15 Nov, read from their stylesheet and one live question)

- Landing to chat: landing dissolves (opacity 0, scale 0.985, 260 ms, cubic-bezier(0.215, 0.61, 0.355, 1)); chat surface fades in (260 ms, same curve, 140 ms delay). The question box docks to the bottom on its own transition (480 ms, cubic-bezier(0.4, 0, 0.2, 1)) and arrives empty ("Ask anything…"); the question appears as the first message at the top right.
- Messages: new message rises 20 px from scale 0.96 and sharpens from a 10 px blur, 440 ms, cubic-bezier(0.4, 0, 0.2, 1).
- Waiting: one "Thinking…" line with a text shimmer.
- Streaming: each word arrives in a span that fades in over 150 ms, ease; chunks of words land together; list markers fade in too.
- Scroll: the new question sits near the top (scroll padding about 124 px under the header); the answer grows below it; the page does not follow the stream.
- Answer footer: one quiet row: Sources pill, thumbs up, thumbs down (32 px icons), copy, download (36 px). Follow-up questions stack under it as 56 px pills with a hairline border.
- Feedback: a thumb fills (solid circle); a popover opens from the button (356 px, radius 32, 1 px hairline, shadow 0 10 40 at 8%, 180 ms, ease-out-quint, from scale 0.8 and opacity 0.35): "Thank you / Your feedback helps us improve / Share more feedback" with a close button. "Share more feedback" opens a centred dialog over a blurred page (432 px, radius 40, enter from scale 0.97, exit to 0.96, 200 ms ease-out): title "What was helpful?", a 120 px text area (radius 16, 1 px border), a full-width 56 px pill Submit that stays disabled until there is text, then "Sending…".
- Composer: white pill, 2 px ring at 10% ink plus 0 4 16 shadow on the landing; 1 px ring at 45% ink plus 0 10 40 shadow at 8% in the dock; ring and shadow transition 700 ms ease-out-quint.
- Sensitive details: "Remove personal information before sending." appears in a grey band above the input inside the composer, and each detected detail is drawn red with a dotted underline inside the field.
- Privacy line under the dock: 12 px, 65% ink, lock "Your privacy" · info "How it works", dotted underlines; hides while the field has focus (200 ms, ease-out-quint), returns after 240 ms.
