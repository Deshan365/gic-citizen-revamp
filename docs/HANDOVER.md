# GIC citizen portal prototype: developer handover

This is a working, clickable prototype of the Government Information Center (GIC) citizen portal. It covers the AI assistant (landing and chat) and the browse side (services, documents and departments). It is a front-end prototype: there is no backend, every answer and catalogue entry is sample content, and nothing a citizen types leaves the browser.

Status: up to date with `main` (7 Dec 2026), after `feature/chat-download` was merged. https://gic-citizen-revamp-v2.vercel.app runs this code. The first live prototype, https://gic-citizen-revamp.vercel.app, still runs `778e31c`.

| | |
|---|---|
| Live prototype | https://gic-citizen-revamp.vercel.app |
| Repository | https://github.com/Deshan365/gic-citizen-revamp (branch `main`) |
| Rules it was built against | https://gic-assistance-reference.vercel.app (the 18 asks; code comments cite them as "Ask 9", "Ask 16" and so on) |
| System it replaces | https://staging.citizens.ai-gicp.com/en |

---

## 1. Run it

Requirements: Node 20 or later (built on Node 24) and pnpm.

```bash
pnpm install
pnpm dev --port 3700        # http://localhost:3700
```

| Command | What it does |
|---|---|
| `pnpm dev` | Development server with hot reload |
| `pnpm build` | Production build (also type-checks the pages) |
| `pnpm start` | Serves the production build |
| `pnpm lint` | ESLint (should report nothing) |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm format` | Prettier over all `.ts` and `.tsx` files |

`/` is the language gate. `/en`, `/si` and `/ta` open the assistant in English, Sinhala or Tamil.

---

## 2. Stack

| Part | Choice |
|---|---|
| Framework | Next.js 16 (App Router, React 19), statically generated per language |
| UI | shadcn/ui with AI Elements (Message, Bubble, MessageScroller, Trace, Questionnaire, InputGroup) on Base UI primitives (`@base-ui/react`) |
| Styling | Tailwind CSS 4, tokens in `app/globals.css` |
| Font | Google Sans (Latin, Sinhala and Tamil in one family) via `next/font` |
| Icons | lucide-react |
| Theme | A small provider in `components/theme-provider.tsx` (no library): light by default, the system setting is ignored |

---

## 3. Routes

| Route | Page |
|---|---|
| `/` | Language gate |
| `/[lang]` | Assistant landing (greeting, question box, starter questions) |
| `/[lang]/chat` | Assistant conversation |
| `/[lang]/services` | Browse home: search, 8 topics, popular services, links to documents and departments |
| `/[lang]/topics/[topic]` | Topic (life event): its services, its documents, departments involved |
| `/[lang]/services/[service]` | Service guide: key facts, steps, what you need, where to go, sources, Ask about this |
| `/[lang]/documents` | Document library with filters (in the URL: `?type=form&department=railways&topic=travel&language=si&sort=az&q=passport`) |
| `/[lang]/documents/[doc]` | Document: summary, original in each language, services that use it, details |
| `/[lang]/search?q=` | Search across topics, services, documents and departments, with tabs and counts |
| `/[lang]/departments` | Departments A to Z |
| `/[lang]/departments/[id]` | Department: services, documents by type, unit filter (`?unit=commercial`), contact, topics |
| `/[lang]/about` | About GIC |

`[lang]` is `en`, `si` or `ta`. Every page is pre-rendered for all three.

---

## 4. Where things live

```
app/
  (gate)/                 language gate at /
  [lang]/layout.tsx       html lang, theme, header; one layout per language
  [lang]/(assistant)/     landing and chat share this layout so the question box is one element
  [lang]/services, topics, documents, search, departments, about
  globals.css             colour tokens, focus rules, all motion
  robots.ts               disallows indexing (prototype)
components/
  gic/                    THE ASSISTANT (chat code, see section 6)
    assistant.tsx         landing and chat surface, thread state, view transitions, New chat
    chat.tsx              building blocks: Composer (question box), answers, sources, follow-ups
    stream.tsx            word-by-word streaming of sample answers
    feedback.tsx          thumbs up and down, thank-you popover, feedback form
    info-dialogs.tsx      "Your privacy" and "How it works" dialogs
    lang-context.tsx      useLang() and useT()
  browse/                 the browse side (section 7)
  site/                   header (with the menu), footer, departments A to Z list
  theme-provider.tsx      light and dark (no library), useTheme()
  ui/                     shadcn and AI Elements components (registry code; upgrade with the shadcn CLI)
lib/
  i18n.ts                 every interface string in en, si and ta
  assistant.ts            the mock assistant: reply(text, lang, context, intent)
  content.ts              sample answers the mock assistant uses
  catalog.ts              sample catalogue for the browse side, plus search
  chat-export.ts          what goes into a downloaded answer or chat
  chat-pdf.ts             makes the PDF in the browser
  pii.ts                  in-browser personal-details check
  handoff.ts              carries a question from any page into the chat
scripts/                  screenshot and video harnesses, palette generator
public/emblem.svg         Sri Lanka's national emblem (Wikimedia Commons, public domain; insignia, official use only)
cook/, cook-archive/      design iteration notes (brief, rounds, critiques); not used at runtime
```

---

## 5. Languages

- All interface text is in `lib/i18n.ts`, one dictionary per language with identical keys (TypeScript enforces this: `Dict = typeof en`). Use `useT()` in client components and `getDict(lang)` in server components.
- The language is the first URL segment. Switching language keeps the rest of the path.
- Every element in a language other than the page's carries its own `lang` attribute, so screen readers and fonts switch correctly.
- Sinhala and Tamil get extra line height through `:lang(si)` and `:lang(ta)` in `globals.css`.
- Catalogue body text (guide steps, document summaries) is English only. On Sinhala and Tamil pages it is labelled "Shown in English". Topic names, service titles and service summaries are translated.
- **All Sinhala and Tamil strings are drafts and need a native-speaker review before any public use.**

---

## 6. The assistant (landing and chat)

### How it behaves

- **Landing to chat.** Sending the first question runs a View Transition: the landing fades and settles back (260 ms), the chat fades in 140 ms later, and the question box travels to the bottom dock over 480 ms. The motion follows america.gov's assistant. The question rises in from a soft blur; the answer streams in word by word.
- **One surface.** `app/[lang]/(assistant)/layout.tsx` renders `<Assistant />` once for both `/[lang]` and `/[lang]/chat`, so the box is the same element in both places. The pages themselves render nothing.
- **New chat** (the plus in the header) asks for confirmation if there is a conversation, then returns to the landing with the box travelling back up. Browser Back and Forward run the same transitions.
- **Answers** show: the answer, key facts, steps, the source document with a link, follow-up questions, thumbs up and down, Copy and Download (all icons, no labels). "I couldn't find that" answers say so plainly and offer rephrasings; off-topic questions are declined politely; "certificate" asks which one.
- **Progress** shows on one line while an answer is prepared: Thinking, then Searching government documents, then Writing your answer (sample timings 0.9 s, 1.3 s and 1.3 s in `assistant.tsx`). Each step replaces the last: it rises 6 px out of a 4 px blur over 300 ms, the old one leaves upward in 150 ms, and only fades under reduced motion.
- **Stop** appears in place of Send while an answer streams.
- **Download and Export chat.** Download saves one question and its answer as a PDF; Export chat (the file icon beside New chat) saves the whole conversation. Both are made in the browser by `lib/chat-pdf.ts` and nothing is sent anywhere. Pages are drawn as images, so Sinhala and Tamil keep their shapes, with the same words as an invisible layer for search, copy and reading aloud. The file has no accessibility tags yet, and source links work only once sources have real web addresses.
- **Feedback.** A thumb fills and opens a small thank-you pop-up. "Share more feedback" turns that same pop-up into a form: a comment for a good answer, a reason (wrong answer, unclear answer, asking for personal details, not what I asked or other) and a comment for a bad one. Either a reason or a comment is enough to submit. A draft survives closing the pop-up. The reasons are one list, the same shape in every language. A line above Submit says that submitting shares the conversation for audit, and Your privacy says the same. In the prototype nothing is shared: feedback stays in this browser session only, so production must send the conversation with the feedback for that line to be true.
- **Your privacy** and **How it works** under the docked box open dialogs.
- The conversation survives a reload in the same tab (sessionStorage), and closing the tab with a conversation open asks first.

### The mock assistant

`lib/assistant.ts` exports `reply(text, lang, context, intent?)`. It routes by keyword and intent:

| Question | Result |
|---|---|
| passport, birth certificate, NIC, business registration | A sample answer from `lib/content.ts` |
| "where", "which documents" (after one of those) | The matching part of that answer |
| fee or cost | "I couldn't find the fee" (deliberately: the guideline says never guess) |
| marriage or death certificate | Not found, with rephrasings |
| "certificate" alone | Clarifying question with three options |
| cricket, weather, films and so on | Off-topic reply |
| anything else | Not found |

`context.topic` remembers the subject, so "Where do I submit the form?" after a passport question answers about passports.

### The question box (`Composer` in `components/gic/chat.tsx`)

- **Hard limit of 1,000 characters** (`maxLength`). Reaching it shows "Up to 1,000 characters. One question at a time works best." with a counter; it does not block sending.
- **Personal details.** `lib/pii.ts` checks the text as it is typed for emails, NIC numbers (old and new), Sri Lankan mobile numbers, passport numbers, card numbers, passwords, PINs and "my name is". Matches are underlined in place and the tray says "Remove personal information before sending." Send waits until they are removed. It is a reminder, not a guarantee, and nothing is sent anywhere.
  - Checked on 15 Nov 2026: 11 of 11 personal examples caught, 0 of 7 harmless questions flagged, 0 of 6 samples of pasted page source flagged.
- Example questions rotate as the placeholder on wide screens.

### Sending a question from another page

`lib/handoff.ts` puts `{ text, intent?, pageTopic?, topic? }` in sessionStorage and the chat picks it up on arrival. It goes through storage rather than the URL so a question never lands in browser history or server logs. The browse side uses this for every "Ask about this" box and chip; the chat then shows "Topic: Renew a passport" and answers in that context.

---

## 7. The browse side

### Content model (`lib/catalog.ts`)

| Type | Fields that matter | Count (sample) |
|---|---|---|
| Topic | `id`, `title` and `need` in three languages | 8 |
| Service guide | `title` and `summary` (three languages), `topic`, `department`, `audience`, `steps`, `needs` (may link a document), `where`, `apply`, `time`, `fee`, `checked`, `docs`, `popular`, `chatTopic` | 22 |
| Document | `type` (form, guide, notice, faq, act, report), `department`, `unit`, `topics`, `versions` (one per language with its own title), `summary`, `points`, `format`, `path`, `published`, `updated` | 39 |
| Department | `name` (three languages), `aka` (short names such as IRD), `summary`, `units`, `site`, `phone`, `address`, `hours` | 12 |

Rules the pages rely on:

- Every service guide lists its source documents; every document says which services use it, or "Reference only".
- A document shows the reader's language version when it exists, otherwise English, labelled.
- Departments are filed in the A to Z by their distinctive word (`sortName()`): "Department of **Railways**" under R, "Ministry of **Defence**" under D.
- Department names, units and the railway forms come from staging; every other title, date, fee, address and summary is sample wording.

### Search

`search(query)` in `lib/catalog.ts` drops question words ("how do I"), strips plurals, requires every remaining word to appear, and ranks services, then topics, then documents, then departments, with title matches first within each. It runs in the browser over the sample catalogue. A real deployment should move this to a server search index.

### Pages and components

| File | Purpose |
|---|---|
| `components/browse/parts.tsx` | Shared pieces: page head and breadcrumb, search box, topic, service and document rows, dates, language labels |
| `components/browse/library.tsx` | Document library filters (state in the URL) |
| `components/browse/results.tsx` | Search results, tabs, highlighting |
| `components/browse/department-docs.tsx` | A department's documents with the unit filter |
| `components/browse/ask.tsx` | "Ask about this" card; reuses the chat's `Composer` and the hand-off |

---

## 8. Header and menu (`components/site/header.tsx`)

- The mark is the national emblem (`public/emblem.svg`), also on the language gate.
- One header on every page: the landing, the chat and the browse pages share it.
- The bar spans the window, with 16, 24 or 32 px side margins, up to 1440 px wide; beyond that it stays centred so the controls never drift to the far corners. Page content below keeps its own narrower reading widths.
- Phone: emblem and "GIC", New chat (a plus, on the chat page only) and Menu. Search, the sections, the languages and the theme are all inside Menu.
- Tablet (768 to 1023 px): emblem, full name and Beta; Search; Menu.
- Desktop (1024 px and up): emblem, name and Beta on the left; the four sections (Ask, Services, Documents, Departments) in the centre; on the right New chat (chat page), Search, a language menu (globe, plus the language's name from 1280 px) and a light or dark button. There is no Menu at this width, because everything it holds is already in the bar.
- The bar is a three-column grid whose outer columns share the leftover space equally, so the sections sit on the screen's centre line. When one side needs more room (long Sinhala or Tamil labels next to New chat, up to about 1366 px) the sections move off centre instead of running under the controls. Measured: no overlap or sideways scroll at 1024, 1100, 1279, 1280, 1366, 1440 and 1920 px in all three languages.
- The language menu lists each language in its own script, as links to the same page in that language.
- **Menu** is a card that drops from the bar: a search field and close button, the four places as rows with an icon and a one-line description (the current one has a gold icon), and a settings band with the three languages and a light or dark button. Focus starts on the first row, Escape returns focus to Menu, choosing a link or searching closes it.
- New chat is rendered by the assistant into a slot in the header (`HEADER_ACTIONS_ID`), so the header itself has no chat logic.

---

## 9. Look and motion

- **Palette.** Monochrome around the brand gold `#FFC700`, generated by `scripts/palette.mjs` (culori). Gold is a fill only; text on gold is ink. Semantic tokens (`--primary`, `--muted`, `--accent-text` and so on) are in `app/globals.css` for light and dark.
- **Theme.** Light for everyone by default; the switch is in the bar on desktop and in Menu below 1024 px, and is remembered in `localStorage` (`theme`). `components/theme-provider.tsx` holds the provider and `useTheme()`; a one-line script at the start of the `<body>` in `app/[lang]/layout.tsx` (in `<head>` it caused React error 418 on some loads and dropped dark mode). The provider also puts dark back after a language switch, which brings a new `<html>` applies dark before first paint. It replaced next-themes, whose script rendered from a client component and made React 19 log a console error in development.
- **Motion.** All keyframes and View Transition rules are in `app/globals.css` (section "Motion"). Values: landing out 260 ms `cubic-bezier(0.215, 0.61, 0.355, 1)`; chat in 260 ms after 140 ms; box travel 480 ms `cubic-bezier(0.4, 0, 0.2, 1)`; message rise 440 ms; streamed words 150 ms. Every movement is turned off under `prefers-reduced-motion`; View Transitions are skipped entirely.
- **Browser support.** View Transitions run in Chromium and Safari 18. Elsewhere the state changes without the animation. Not tested in Firefox or Safari.

---

## 10. Accessibility in place

- Skip link, `lang` on every foreign-language element, one `h1` per page, breadcrumbs as `nav`.
- 44 px touch targets for controls (footer links are 32 px); visible focus ring on everything (ring colour `--ring`).
- The progress line is one line that steps through "Thinking about your question", "Searching government documents" and "Writing your answer"; a hidden polite live region announces each step once, so progress is heard without reading every streamed word.
- Dialogs (New chat confirm, feedback form, privacy, how it works, Menu) trap focus and return it.
- The personal-details underline is backed by a text notice, not colour alone.
- Not yet checked: a full screen-reader pass (VoiceOver, NVDA, TalkBack) and 200% zoom.

---

## 11. What the browser stores

| Key (sessionStorage) | What |
|---|---|
| `gic-chat` | The current conversation, so a reload keeps it |
| `gic-handoff` | A question waiting to be asked from another page (removed once read) |
| `gic-feedback` | Thumbs and feedback text (prototype only; there is no server) |

`localStorage` holds only the theme (`theme`). All of it stays in the browser tab.

---

## 12. Connecting to real systems

| Prototype piece | Replace with |
|---|---|
| `reply()` in `lib/assistant.ts` and `lib/content.ts` | The GIC assistant API. Keep the `Reply` shape (answer, not found, off-topic, clarify) so the UI is unchanged; feed streamed text into the existing `useStream` or replace it with real token streaming. |
| `lib/catalog.ts` | The content store or ingestion pipeline. Pages read only through the exported helpers (`getService`, `docsIn`, `servicesUsing`, `search` and so on), so swapping the data source means reimplementing those. |
| `search()` | A server-side index with the same ranking order. |
| `save()` in `components/gic/feedback.tsx` | A feedback endpoint. |
| Document links (`sourceUrl()`) | Real file URLs per language version. |
| `lib/pii.ts` | Keep as the in-browser reminder, and add server-side redaction before anything is stored or logged. |

---

## 13. What changed compared with staging

| Staging | This prototype |
|---|---|
| Home is an ask box and chips | Centred landing with a greeting in the reader's language; the box travels into the chat |
| Departments, then sub-departments, then a flat list of scraped articles | Topics (life events), then service guides; departments as an A to Z index and a filter |
| Department-name search only | One search across topics, services, documents and departments |
| Article pages show the raw scrape (site menus, "Links (23 found)", garbled Sinhala PDF text) | Summary, key points and the original file in each language, with department, unit and dates |
| Badges WEB CONTENT, DOCUMENT, FAQ | Six plain document types |
| No link between content and the assistant | "Ask about this" on every guide, document and department |
| Staging colours, dark header | Monochrome gold palette, light by default, Google Sans |

---

## 14. Change log

| Commit | Change |
|---|---|
| `b10c79d` | Assistant prototype: landing, chat, streaming, feedback, warnings, gold palette |
| `5ad56dd` | Privacy and How it works dialogs; intro lines removed from the chat |
| `7820c6d` | Light mode by default |
| `4fcf444` | Browse side: services, topics, documents, departments, search |
| `946aa70` | Simpler header; plus icon for New chat |
| `8673f3d` | Menu as a floating card (superseded by `4a7ffda`) |
| `052c688` | Languages in the menu, centred sections, hard 1,000-character limit, fewer false personal-details warnings |
| `8f2cff3` | This handover document |
| `4a7ffda` | Menu redesigned with its own look: search first, described rows, a settings band for language and theme |
| `d488d6b` | Own theme provider in place of next-themes (fixes a React 19 console error in development) |
| `39e208b` | National emblem in place of the placeholder crest |
| `1483768` | Answer progress on one line (thinking, searching, writing) |
| `764b13b` | Thread no longer bounces while an answer streams (`overflow-anchor: none` on the thread) |
| `778e31c` | One header for chat and browse; language menu and theme button on desktop; full-width bar up to 1440 px; section links no longer shift |
| `64543a3` | Feedback in one pop-up with reasons; Copy as an icon; Download and Export chat as PDFs; Tamil header fits (branch `feature/chat-download`) |
| `7180fbf` | Dark mode survives page loads and language switches (branch `feature/chat-download`) |
| `214b081` | Feedback form as one list, with an audit notice (branch `feature/chat-download`) |

A plain-language version is in `CHANGELOG.md` and `docs/CHANGELOG.pdf`.

---

## 15. Checks and tools

- `pnpm build`, `pnpm lint` and `pnpm typecheck` pass on `main`.
- `scripts/shots.mjs` (assistant), `scripts/browse-shots.mjs` (browse side, also reports horizontal overflow and small targets at 390 and 1440 px) and `scripts/video.mjs` (real-time recording of the landing-to-chat move) use Playwright with Chrome for Testing. The browser path inside them points at `~/Library/Caches/ms-playwright/chromium-1243`; change it for another machine. Run them against a production build: `pnpm build && pnpm start --port 3701`, then `node scripts/browse-shots.mjs r01`.
- Design notes and the critique rounds are in `cook/` (browse side) and `cook-archive/2026-11-15-landing-chat/` (assistant). The screenshots they refer to are not committed.

---

## 16. Deployment

- Hosted on a personal Vercel account (project `gic-citizen-revamp`), not the GovTech team. Deploy with:

  ```bash
  pnpm dlx vercel@latest deploy --prod --yes --scope <your-scope> --project gic-citizen-revamp
  ```

- The repository is not connected to Vercel, so a push does not redeploy.
- `robots.txt` disallows everything and every page is `noindex`. There is no password on the prototype.

---

## 17. Known gaps and open decisions

- **Sample content.** Answers, fees, times, addresses, dates and most document titles are illustrative.
- **Translations** in Sinhala and Tamil need native review.
- **Topic coverage.** Health, Land and housing, and Jobs in public service each have one service. Merging topics or adding services is an editorial decision.
- **No backend:** no real assistant, search index, document storage or feedback collection.
- **No attachments** in the question box (out of scope for phase one).
- **Not tested** in Safari or Firefox, or with a screen reader.
- The browse side was iterated to a critic score of about 8.5 out of 10 against a 9 target; the remaining notes are in `cook/ROUNDS.md`.

---

## 18. Conventions

- Interface copy: plain English, sentence case, no em dashes, no Oxford comma, no ALL-CAPS labels.
- Comments explain why, in plain sentences, and cite the guideline ask where one applies.
- Components follow the shadcn pattern: `cn()` for classes, Tailwind utilities, Base UI for behaviour. Prefer editing `components/browse` and `components/site`; `components/ui` is registry code, updated with `pnpm dlx shadcn@latest add <name>`.
- The assistant code (`components/gic`, `lib/assistant.ts`, `lib/pii.ts`, `lib/handoff.ts` and the motion section of `globals.css`) was signed off separately; change it deliberately.
