# Cook ledger: GIC landing hero and transition

Started: 2026-11-15 05:07 +0530
Time: cap 3h
Bar: composition 9/10 | motion 9/10
Calibration offset: none yet
Usage: 5h window, about 20% per hour, never 100% (not readable from here)
Gate: stills approved no | final render not applicable (deliverable is the live UI)
Best so far: none

## Decisions

Made without asking, one line each.
- 05:10 Default theme is dark, light stays on the toggle, because the reference is dark and gold reads strongest on ink.
- 05:10 The hero follows the theme instead of being a fixed dark stage, so the page surface is continuous through the landing-to-chat move.
- 05:10 Brand gold is pinned on step 400 of its ramp (its own lightness). Text on gold is ink (12.58:1 measured). Gold is never used as text on light surfaces (it would fail); gold-800 is the light-theme accent text (7.21:1 measured).
- 05:10 Neutrals carry gold's hue at chroma 0.004 to 0.012, so the palette is one family.
- 05:10 Landing and chat become one persistent client surface under a shared layout, so the question box is literally the same element in both and the move cannot remount it.
- 05:10 Starter questions sit inside the bottom of the image card on the landing, because the question box overlaps the card's top as in the reference.
- 05:10 Departments and About stay in the code but leave the header, because the user said landing and chat first.
- 05:10 The image is a slot: public/hero.jpg is used when present, otherwise a code-drawn monochrome scene of a colonnaded government building.

## User feedback inbox

- none yet

---

## Rounds 01 to 04

Time: 05:10 to 05:18 by the machine clock | cap 3h
Usage: not readable
Focus: get the hero, the palette and the landing-to-chat move standing, then make the move inspectable.

Changes:
- r01: gold monochrome tokens, Google Sans, minimal header, hero (greeting, line, question box in the image's top edge, starters on the image), landing and chat merged into one persistent surface, view-transition move.
- r02: starter chips made solid on the image (they were invisible); send button stays full gold; image and greeting exit faster; harness now pauses the view transition and steps it at exact times.
- r03: the typed question stays in the box while it travels (the box used to empty before it moved).
- r04: typed words fade out before the empty box fades in, so the two never overlap.

Stills: `cook/stills/r01` to `r04` | Side by side: `cook/compare/r04/`

Measured (node scripts/palette.mjs): body 18.86:1, muted text 6.80:1 light and 7.92:1 dark, ink on gold 12.58:1, light accent text 7.21:1, citizen bubble 13.88:1.
Own score (logged, never decides): composition 8.5, motion 8.
Not checked this round: real-time smoothness (the browser pane is hidden, so frames come from paused animations, not a recording); Safari and Firefox; screen reader.

Decisions:
- 05:14 Stills come from headless Chromium via scripts/shots.mjs, because the app's browser pane is hidden and does not run animations.
- 05:15 The composer keeps its hint line on the landing, because ask 17 needs the limit stated before it is reached.
- 05:17 Reviews requested by the user (emil-design-eng for motion, better-interface for UI) run as two extra read-only reviewers beside the two image-only critics.

## Round 04 scoring (first critic pass)

Scores, eyeballed: 2 image-only critics (one same model, one Sonnet), raw, no calibration offset yet.

| Shot | Critic A | Critic B | Median |
|---|---|---|---|
| Desktop landing | 7 | 7 | 7 |
| Phone landing | 6 | 6 | 6 |
| Light landing | 6 | 7 | 6.5 |
| Chat | 6.5 | 7 | 6.75 |
| Colour | 6.5 | 7 | 6.75 |
| Type | 7 | 7 | 7 |
| Image | 5 | 6 | 5.5 |
| Motion | 4 | 5 | 4.5 |

Top gaps from critics:
1. Motion: the box faded to almost nothing mid-flight and reappeared in the dock, with a near-empty frame at 180 ms (caused by the r04 sequential fade).
2. Image: flat vector with outlined palms read as clip-art.
3. Phone: chips clipped mid-word, helper text wrapped, no service name.
4. Light theme: the dark image sat as a heavy slab on a pale page.
5. Chat: muddy bubble, heavy composer ring, composer jammed to the bottom.

Reviews (read-only): emil-design-eng motion review, 10 findings; better-interface review, 12 findings (4 HIGH).

## Rounds 05 to 09

Time: 05:20 to 05:40 by the machine clock
Focus: motion first, then image, then the review findings.

Changes:
- r05: the box stays fully solid and travels on one curve (460 ms); the old picture of it rides along holding the typed words and the empty box fades in on arrival. Greeting and image clear in 140 to 160 ms. Thread lines arrive one by one (header, opening lines, question, status). Image redrawn: domed colonnaded building across water, tonal layers, haze, grain, no outlines, off-centre, with its own grade per theme. Chips on the image are translucent (dark) or white (light). Citizen bubble is neutral. Opening lines are quieter. Fact card hugs its content.
- r05 (motion review): double-submit and route race closed (claim busy and mode before the transition); harness hook only outside production; image drift moved to the picture's own element so it is composited, and paused during the move; entrance order is card then box, 500 to 600 ms; press feedback uses ease-out and drops the 1 px snap; reduced motion also zeroes delays; example questions pause while the box is focused.
- r06 (interface review): one solid focus ring everywhere (ink on light, gold on dark, 2 px, offset); question box border raised to neutral-500; focus order on the landing is box then chips; language switch is three links at 44 px; image height follows the viewport so chips and hotline stay above the fold; example questions wrap to two lines and stop after one pass; Send with an empty box focuses the box, and looks unavailable only while an answer is on its way; countdown announced at 20, 10 and 0 only; the whole hotline sentence is the link.
- r07 to r09: chips wrap inside the image on narrow screens; phone image taller; building kept in frame on phones.

Stills: `cook/stills/r05` to `r09` | Side by side: `cook/compare/r09/`

Measured:
- node scripts/shots.mjs r09: at 320 px in en, si and ta, horizontal overflow 0 px and no target under 44 px on the landing.
- Focus ring (solid --ring): 18.86:1 light, 12.58:1 dark, from node scripts/palette.mjs pairs.

Not acted on, with reasons:
- Interface review finding 4 (no live region): the scroller's content element already carries role="log" from the primitive, checked in the installed package, so answers are announced.
- Critic request to shrink the composer to a one-line pill and to turn copy, print and rating into icons: the brief keeps the limit hint visible and labels on actions.
- Critic request for a warmer greeting: "Welcome" is the user's wording.

Not checked: real-time smoothness on a visible screen, Safari and Firefox view transitions, a screen-reader run, printing.

## Round 09 scoring (second critic pass) and round 11 scoring (third pass)

Scores, eyeballed: 2 image-only critics per pass (one same model, one Sonnet), raw. No user estimate yet, so no calibration offset.

| Dimension | r04 median | r09 (C, D) | r09 median | r11 (E, F) | r11 median |
|---|---|---|---|---|---|
| Desktop landing | 7 | 7.5, 7 | 7.25 | 8, 7 | 7.5 |
| Phone landing | 6 | 6.5, 6 | 6.25 | 7, 6 | 6.5 |
| Light landing | 6.5 | 7, 7 | 7 | 7.5, 7 | 7.25 |
| Chat | 6.75 | 7.5, 7 | 7.25 | 7.5, 7 | 7.25 |
| Colour | 6.75 | 7.5, 7 | 7.25 | 7.5, 7 | 7.25 |
| Type | 7 | 8, 7 | 7.5 | 8, 7 | 7.5 |
| Image | 5.5 | 6, 5 | 5.5 | 6.5, 6 | 6.25 |
| Motion | 4.5 | 8, 5 | 6.5 | 8, 6 | 7 |

The two critics differ by more than 1.0 on motion in both later passes. A third critic was not added. The Sonnet critic has scored every pass between 5 and 7 regardless of changes and has contradicted earlier advice (chips off the image, then back on it), so treat its numbers as a floor.

## Rounds 10 to 12

Changes:
- r10: building softened into a blurred mass with no column slits; light-theme floor is warm gold, not brown; phone starters moved under the picture; placeholder waits until the box lands; send button no longer greys on arrival; chips, image and hotline clear in about 100 ms; rating gets a visible label; action row sits on a hairline; fact card spans the column; send button 48 px with a 20 px arrow.
- r11: thread lines start a little earlier.
- r12: stray water hairlines removed; long soft waterline; bloom behind the dome; dark grade runs pure gold to near black; outer card ring removed so the box has one frame; box inset 20 px and padded 16 px; phone image taller with full-width starters under it; top of the chat thread fades instead of clipping; typed words stay in the box for the first 100 ms of the move; thread lines stagger at 70 ms from 150 ms.

Stills: `cook/stills/r10` to `r12`. r12 has NOT been scored by critics.

Measured (node scripts/shots.mjs r12): 320 px landing in en, si, ta has 0 px horizontal overflow and no target under 44 px. pnpm build, pnpm lint and tsc pass.

Stop check: bar no (best medians 7 to 7.5 against 9; image 6.25) | cap not reached | stills approved no | final not applicable -> paused at the gate for the user's read of the stills, because three passes show the remaining gap is mostly the placeholder image, which the user said they will replace.
Next focus if continued: a real photo in public/hero.jpg (or a stronger drawn scene), then the phone landing, then a compact docked composer (needs the box to change height mid-move without stretching).
Best so far: round 12, `cook/stills/r12/`

## User feedback inbox (update)

- 15 Nov, after round 12: "Keep cooking" | rounds 13 on | open (no specific target given; continuing on critic gaps)

## Rounds 13 to 19

Focus: the image (weakest in every pass), the oversized question box, then the send gesture.

Changes:
- r13: image redrawn as a colonnade interior in perspective (columns running to a lit doorway, lit and shaded sides, light across the floor, haze, grain). Question box rebuilt as one compact row (question and hint left, send right), the same size on the landing and in the dock. Example questions now cycle as the real placeholder with a colour fade.
- r14: ceiling added; duplicate React keys in the image fixed (they were the dev overlay's "2 issues"); favicon added (the 404).
- r15: inner wall added.
- r16: nearest column (a hard strip on the left edge) removed; doorways, cornice and skirting on the wall; less saturated mid-tones; scrim behind the box; new light-theme grade; phones show the plain placeholder and a shorter image so all three starters fit above the fold; image exits upward with a slight scale.
- r17, r18: the typed question lifts out of the box as a ghost bubble and travels to where its message sits, then hands over to the real bubble. A first attempt with a named element inside the scroller did not work because the browser does not capture it there.
- r19: rounder column shading, column shadows, far shore, parapet between the columns; light-theme scrim and vignette are cream, not brown; header narrowed to the content column so the mark, the box and the thread share a left edge; rating right-aligned on the action row with no divider; source link and View source on one line; fact card has a fixed label column; box travel 500 ms after a 40 ms beat; bubble is its own layer above the box and lifts before arcing across; opening lines, question and status arrive one by one from 180 ms; placeholder returns by 180 ms.

Scores, eyeballed (raw, no calibration offset; user has given no estimate):

| Dimension | r04 | r09 | r11 | r15 (G, H) | r15 median | r18 (I, J) | r18 median |
|---|---|---|---|---|---|---|---|
| Desktop landing | 7 | 7.25 | 7.5 | 7.5, 7.5 | 7.5 | 8, 8 | 8 |
| Phone landing | 6 | 6.25 | 6.5 | 6.5, 6 | 6.25 | 7, 7 | 7 |
| Light landing | 6.5 | 7 | 7.25 | 6.5, 7 | 6.75 | 7, 7 | 7 |
| Chat | 6.75 | 7.25 | 7.25 | 8, 7 | 7.5 | 7.5, 7.5 | 7.5 |
| Colour | 6.75 | 7.25 | 7.25 | 7, 7.5 | 7.25 | 7.5, 7.5 | 7.5 |
| Type | 7 | 7.5 | 7.5 | 8, 7.5 | 7.75 | 8, 8 | 8 |
| Image | 5.5 | 5.5 | 6.25 | 6, 6.5 | 6.25 | 6.5, 6.5 | 6.5 |
| Motion | 4.5 | 6.5 | 7 | 7.5, 5.5 | 6.5 | 7, 7.5 | 7.25 |

From r18 both critics run on the same model, because the Sonnet critic scored every pass 5 to 7.5 whatever changed. r19 is being scored.

Measured (node scripts/shots.mjs r19): 320 px landing in en, si and ta has 0 px horizontal overflow and no target under 44 px (the one-line textarea is excluded; its whole left side of the box is the tap area). pnpm build, pnpm lint and tsc pass.

Not checked: real-time smoothness on a visible screen; Safari and Firefox; screen reader; printing.
Best so far: round 19, `cook/stills/r19/`

## Rounds 20 and 21

Changes:
- r20: bubble moves across and up together and ends as the box docks; thread lines start at 120 ms; light theme has real tone behind the box again (the cream scrim left the box on an empty band); dark shadows lean amber so they stop reading olive; far columns are crisp (one blur rule); image bleeds 56 px past the box each side so the offset is deliberate; selected language is a quiet 15 percent fill, not solid white; send arrow is 20 px and centred; stars are 16 px glyphs in 44 px targets; phone image is at least 360 px tall with the starters on its lower edge.
- r21: the emptied box shows from the first frame and the words are only ever in the bubble, so they never appear twice; the bubble starts in the box at the text's position, waits a 40 ms beat, peaks half-way and settles; placeholder returns after the box lands (400 ms); image exits with a small drop and scale; nothing shows above the box on the landing (scrim is opaque past the box); softer doorway glow, blurred horizon, quieter parapet rail; starters sit 12 px higher on the image.

Scores, eyeballed (raw, 2 critics on the same model, images only):

| Dimension | r19 (K, L) | r19 median | r20 (M, N) | r20 median |
|---|---|---|---|---|
| Desktop landing | 8, 7.5 | 7.75 | 8, 8 | 8 |
| Phone landing | 7, 6 | 6.5 | 7, 7 | 7 |
| Light landing | 7, 6 | 6.5 | 7, 7 | 7 |
| Chat | 7.5, 7 | 7.25 | 7.5, 8.5 | 8 |
| Colour | 8, 7 | 7.5 | 7.5, 8 | 7.75 |
| Type | 8, 7.5 | 7.75 | 8, 8.5 | 8.25 |
| Image | 6.5, 5 | 5.75 | 6.5, 6.5 | 6.5 |
| Motion | 7.5, 7 | 7.25 | 7.5, 8 | 7.75 |

r21 has NOT been scored. It applies the motion and image points both r20 critics shared.

Not acted on, with reasons:
- Follow-up chips moved up under the answer, and "New chat" moved into the site bar: the user's reference places follow-ups above the question box and New chat in the assistant's own header.
- Icon-only actions and a single collapsed rating control: the reference keeps visible labels.
- Phone starters: critics have asked for them on the image and off it in alternate passes; they are on the image, as on desktop.

Measured (node scripts/shots.mjs r21): 320 px landing in en, si, ta has 0 px overflow and no target under 44 px. pnpm build, pnpm lint and tsc pass.

Stop check: bar no (best medians 7 to 8.25 against 9; image 6.5 for four passes running) | cap not reached by the machine clock | stills approved no -> paused at the gate. The image has not moved past 6.5 in four passes with three different drawings, so the next real gain is a photograph in public/hero.jpg, which the user said they will supply.
Best so far: round 21, `cook/stills/r21/`

## User feedback inbox (update)

- 15 Nov: "I'm not the biggest fan of the 'Landing page' ... the images don't really work ... I don't think having rotating images is going to work. I want to keep the transitioning text box, build the experience around." | done in r22 (option A, chosen by the user)
- 15 Nov: "can we remove this, Up to 1,000 characters. One question at a time works best. I would like to have something similar to the warning ... Keep the landing page UI minimal" | done in r22 (privacy tray; limit shows only in the last 20 characters)

## Rounds 22 and 23

Research: Mobbin, AI chat home screens (Claude, ChatGPT, Gemini, Copilot, Perplexity, Deel, SchoolAI, Plane), phone empty states and help-centre homes. Four layouts offered; user chose A, centred and bare.

Changes:
- r22: landing is now greeting, one line, the question box and three starter chips, centred; no image, no hotline line. The box is the same width on the landing and in the dock (768 px), so the move never stretches. Question box sits in front of a tray reading "Remove personal information before sending." in en, si and ta; the tray travels with the box; it is the field's description for screen readers. The visible character-limit hint is gone; the count appears in the last 20 characters. Starter chips leave with a 110 ms fade.
- r23: the drawn image, its grade tokens, its drift and its entrance are removed. Warning text 13 px on phones so it holds one line in English at 390 px.

Measured (node scripts/shots.mjs r23): 320 px landing in en, si and ta, 0 px overflow, no target under 44 px. pnpm build, pnpm lint and tsc pass.
Not scored by critics: the user picked the direction directly.
Trade-off logged: ask 17 wants the limit stated before it is reached; the user asked for it removed.
Best so far: round 23, `cook/stills/r23/`

## User feedback inbox (update)

- 15 Nov: "make the chat page match this minimal style too" | done r24
- 15 Nov: "This warning shouldn't be persistent. should only come when user exceed the character limit ... and if we detect names or some credential" | done r24 (lib/pii.ts)
- 15 Nov: "improve the header, the language select should be dropdown in mobile" | done r24

## Rounds 24 and 25

Changes:
- r24: the notice tray only shows when the question is over 1,000 characters ("Up to 1,000 characters. One question at a time works best." with a live count; sending is held) or looks like it holds personal details ("Remove personal information before sending."; sending is not held). It slides up from behind the box, 200 ms in and 150 ms out, and the box never moves. lib/pii.ts checks emails, NIC numbers (old and new), Sri Lankan mobiles, passport numbers, card numbers, password or PIN values and "my name is" in all three languages; 10 of 10 personal and 0 of 5 harmless test questions matched as expected. Header: language is a raised segmented control on wide screens and a menu (globe, current language, chevron) under 640 px; the selected pill is raised instead of filled. Chat: the "GIC Assistant / AI / New chat" row is gone; New chat is a quiet button in the site header (chat only), the page topic is one line at the top of the thread, and a single footnote under the box says answers can be wrong.
- r25: New chat fades into the header above its layer during the move; the send button stays full strength while an answer loads and only dims when the question is over the limit.

Measured (node scripts/shots.mjs r25): 320 px landing in en, si, ta: 0 px overflow, no target under 44 px. pnpm build, pnpm lint and tsc pass.
Known: the theme and language controls shift left by one button's width at the moment New chat appears.
Best so far: round 25, `cook/stills/r25/`

## User feedback inbox (update)

- 15 Nov: "fix the header jump when New chat appears. Also this text at the bottom shouldn't be there." | done r26
- 15 Nov: "/review-animations of the bounce of the chat when the user enters something from the landing page, Please use the same fade animation as america.gov" | done r26

## Round 26

Research: read america.gov's own stylesheet (no question was submitted). Their landing-to-chat move: the landing dissolves (opacity to 0, scale to 0.985, 260 ms, cubic-bezier(0.215, 0.61, 0.355, 1)); the chat surface fades in (260 ms, same curve, 140 ms delay); each new message rises 20 px from scale 0.96 and sharpens from a 10 px blur over 440 ms on cubic-bezier(0.4, 0, 0.2, 1).

Bounce, causes found:
- The typed question flew on a two-part path that rose 30 px above its line and then dropped back onto it.
- The box travelled 500 ms on an ease-in-out across most of the screen while the thread lines rose 10 px each underneath it.
- Several layers were moving on different curves at once (box, bubble, three rising lines).

Changes:
- The box, bubble, greeting and thread no longer travel or carry their own view-transition layers. The whole page dissolves and the chat fades in with america.gov's values above. The header holds still on top; New chat fades in with the chat.
- New questions and answers in this visit rise in with america.gov's message entrance; messages restored from an earlier visit do not animate. Under reduced motion, messages fade only.
- New chat sits out of the header's flow, just before the theme button, so the theme and language controls never shift.
- The chat footnote ("Answers come from official sources but can be wrong...") is removed.

Measured (node scripts/shots.mjs r26): 320 px landing in en, si, ta, 0 px overflow, no target under 44 px. pnpm build and pnpm lint pass.
Best so far: round 26, `cook/stills/r26/`

## User feedback inbox (update)

- 15 Nov: "bring back the travelling box with the fade. Just the chat shouldn't bounce." | done r27 to r28
- 15 Nov: "/cook please thoroughly go through america.gov ... how the transition works, then how the new messages are placed and how the scroll and streaming works and then remove this star system for rating and move to thumbs up and down one. Let the users submit answer to the thumbs up and down (study that as well)" | done r27 to r30 (study in SHOTS.md, Motion study 2)
- 15 Nov: "we could have something like this in case of sensitive information. look at the subtle shadows etc. the transitions." (screenshot of america.gov's "Your privacy · How SI works" line) | done r27

## Rounds 27 to 30

Research: america.gov, read from its stylesheet and one live generic question ("How do I renew my passport?", no personal details). One thumbs-up was sent to their site to open the feedback flow; the longer feedback form was opened and closed without submitting. Notes in SHOTS.md.

Changes:
- r27: question box travels again to the dock on america.gov's 480 ms cubic-bezier(0.4, 0, 0.2, 1) while the page dissolves and the chat fades in (260 ms; 140 ms delay); the box's contents cross-fade in 120 ms and the box stays solid. Answers stream: words arrive in bursts every 90 ms and each fades in over 150 ms; fact rows and steps arrive in reading order; the source line, actions and follow-ups appear once the stream ends. Stars are gone: thumbs up and down (44 px targets, 16 px icons) open a thank-you popover from the thumb (180 ms from 80% scale, ease-out-quint) with "Share more feedback", which opens a dialog ("What was helpful?" or "What went wrong?", a text area, a full-width Submit that waits for text, "Sending…", then "Thanks. Your feedback was sent."); feedback is kept in sessionStorage. Follow-ups now stack under the newest reply as 56 px pills (america.gov placement); starters stay above the box only while the thread is empty. Privacy line under the docked box ("Your privacy · How it works", 12 px, dotted underlines) hides while the box has focus (200 ms) and returns 240 ms after. Detected personal details are drawn red with a dotted underline inside the box. Box shadow 0 10 40 at 8%, transitions 700 ms ease-out-quint.
- r28: the box travels empty (placeholder held back for 480 ms), so the typed words and the placeholder never overlap. Only the personal value is underlined (the name, not "my name is"). PIN and OTP need digits and passwords need "is", ":" or "=", so "PIN code" and "forgot my password" no longer trigger.
- r29: send button is muted while the box is empty, and becomes a stop button while an answer is on its way or streaming (stopping keeps what arrived). Box focus ring is 1.5 px at 75% instead of 2 px. Chosen thumb is a gold icon on a muted disc. Popover is raised on a lighter surface with a hairline and a deeper shadow in dark. Dialog has 24 px padding and a lighter 4 px blur behind it. Thread fades only at the top. More room between the landing line and the box for the notice tray.
- r30: lint fix; phone shot waits for the follow-ups.

Scores, eyeballed (r28, 2 critics, same model, images vs america.gov's live screens):
| Screen | A | B | Median |
|---|---|---|---|
| Answer end | 8 | 7.5 | 7.75 |
| Streaming | 7 | 7 | 7 |
| Thank-you popover | 7 | 8 | 7.5 |
| Feedback dialog | 7 | 7 | 7 |
| Personal details | 7 | 7.5 | 7.25 |
| Transition | 6 | 7 | 6.5 |
| Phone chat | 8 | 7.5 | 7.75 |
r29 and r30 apply the shared points and are not scored.

Not acted on, with reasons:
- Both critics asked to drop the blur from the message entrance and stop the landing and chat from overlapping during the fade: both are america.gov's own motion, which the user asked for.
- Critic B measured a 263 px snap in the box and New chat pushing the header: misread rows of the frame grid; the frames show a steady move and a fixed header.
- Warning inside the box's card pushing it down (america.gov's way): the tray slides from behind and never moves the box, which the user approved earlier.

Measured: personal detection 11 of 11 caught, 0 of 7 harmless flagged (node test of lib/pii.ts). 320 px landing in en, si, ta, 0 px overflow, no target under 44 px. pnpm build and pnpm lint pass.
Not checked: live real-time motion (the browser pane is hidden; frames are paused and stepped), Safari and Firefox, screen reader with the feedback dialog.
Best so far: round 30, `cook/stills/r30/`

## User feedback inbox (update)

- 15 Nov: "Keep cooking" (after round 30) | rounds 31 to 34

## Rounds 31 to 34

Harness: scripts/video.mjs records the landing-to-chat move, the stream, a thumbs-up and the way back in REAL TIME with Playwright (1280x800 webm in cook/video/rNN/); frame grids are cut at 25 fps (moves) and 10 fps (stream). This replaces judging motion only from paused frames.

Changes:
- r31: the status line ("Searching government documents") now arrives after the question has risen in, not before. Light theme checked for the popover, form, underlines, over-limit tray and phone chat.
- r33: going back, the box travels up empty too, and the starters wait until it has landed, so the old and new placeholders never overlap and nothing shows through the moving box.
- r34: answers no longer blur in; the first words are there the moment the status line goes, so there is no empty beat. The facts table fades in whole instead of row by row. The first question of a thread is not anchored: the view follows its answer down, and all scrolling is smooth (motion-safe), so the end of an answer no longer jumps. Later questions are still lifted to the top. Send rests (dimmed, aria-disabled) while personal details are flagged, as america.gov does; the tray says why. In the dark popover "Share more feedback" is a visible pill and the popover sits 10 px off the thumb.

Scores, eyeballed (r32, real-time frames plus stills, 2 critics, same model):
| Screen | E2 | F2 | Median |
|---|---|---|---|
| Answer end | 8.5 | 8.5 | 8.5 |
| Popover | 8.5 | 8 | 8.25 |
| Dialog | 8.5 | 8.5 | 8.5 |
| Personal details | 8 | 8.5 | 8.25 |
| Move to chat (real time) | 8 | 8 | 8 |
| Streaming (real time) | 7.5 | 7.5 | 7.5 |
| Back (real time) | 8 | 8 | 8 |
| Light theme | 8.5 | 8.5 | 8.5 |
r33 and r34 fix the shared points (streaming hand-off, table, end jump, back overlap, popover button, send with personal details) and are not scored.

Not acted on, with reasons:
- Keeping the typed text in the moving box, dropping the blur on questions, a different box curve and keeping the privacy line visible while typing: all are america.gov's own behaviour, which the user asked to follow.

Measured: real-time video frames (cook/video/r34). 320 px landing in en, si, ta, 0 px overflow, no target under 44 px. pnpm build and pnpm lint pass.
Not checked: Safari and Firefox, screen reader with the feedback dialog.
Best so far: round 34, `cook/stills/r34/`, `cook/video/r34/dark.webm`

## Round 35 (15 Nov 2026)

User: "when the user clicks on new chat can we bring them back to the main landing page?"

- New chat now returns to the landing (`/en`, by replace so Back skips the emptied chat). The thread clears inside the same view transition that carries the box up: chat dissolves, box travels 480 ms, Welcome fades in, placeholder after the box lands, starters rise after it.
- With no conversation yet, New chat goes straight to the landing; with one, the "Start a new chat?" confirm stays.
- Checked in real time: cook/video/r35/dark-newchat.webm, frames in newchat-grid.jpg. The dialog fades out with the old page rather than closing first; left as is.
- scripts/video.mjs takes a third argument, `newchat`, for this ending.
- Not scored by critics this round.

## Rounds 36 and 37 (15 Nov 2026)

User: "keep cooking, check for any updates. Then we can deploy this to github and share, and also vercel"

Updates: next and eslint-config-next 16.4.4 to 16.4.6, lucide-react 1.73.0, prettier 3.10.1. Majors (eslint 10, TypeScript 7, @types/node 26) left for a separate pass. AI Elements: message, bubble, message-scroller and input-group match the registry; questionnaire and trace taken from upstream (they fix two broken class names, `border -input` and `shrink-0group-data`).

Scores, eyeballed (r36, real-time frames plus stills, 2 fresh critics, same model):
| Screen | A | B | Median |
|---|---|---|---|
| Landing | 8.6 | 8.4 | 8.5 |
| Move to chat | 8.4 | 8.0 | 8.2 |
| Streaming | 8.3 | 7.8 | 8.05 |
| Answer end | 7.8 | 6.9 | 7.35 |
| Popover | 7.6 | 7.0 | 7.3 |
| Dialog | 8.2 | 7.6 | 7.9 |
| Personal details | 7.3 | 7.1 | 7.2 |
| New chat return | 7.9 | 6.9 | 7.4 |
| Phone chat | 7.8 | 7.8 | 7.8 |

r37 fixes, the points both critics shared:
- New chat return: the two placeholders no longer cross; the placeholder goes at once while the box travels and fades back when it lands (checked in cook/video/r37).
- Follow-ups are 44 px with 14 px text, the same as the landing chips, still stacked.
- The thumbs row is pulled 14 px in so the glyph lines up with the answer's edge.
- Send while the question is held (over the limit or personal details) is the neutral resting style, not dimmed gold.
- Deploy prep: robots.txt disallows all and every page is noindex.

Not acted on, with reasons: the privacy line hiding while the box has focus, the popover opening above the thumb over the answer, the tray sitting above the box and the first answer not anchored: all america.gov behaviour or earlier user decisions.

Not scored after r37. Not checked: Safari and Firefox, screen reader with the feedback dialog.
