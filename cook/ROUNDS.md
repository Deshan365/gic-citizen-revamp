# Cook ledger: GIC browse, services and documents

Started: 2026-11-15 12:34 +0530
Time: floor 6h | cap none
Bar: 9/10 critic median per screen (findability, hierarchy, type and copy, trilingual, polish, consistency)
Calibration offset: none yet
Usage: 5h window, about 20% per hour, never 100%
Gate: stills approved no | deploy not started
Best so far: none

## Decisions

- 12:34 Defaults accepted by the user for all ten intake points.
- 12:34 Previous run archived at cook-archive/2026-11-15-landing-chat.

## User feedback inbox

- 12:30 "make sure the entire system defaults to light mode" | pre-run | done, 7820c6d, checked with a dark system setting
- 12:30 "DO NOT TOUCH ANY OF THE AI- CHAT CODE" | standing rule

---

## Rounds 1 to 3 (15 Nov 2026, 12:34 to about 13:15)

Built (no chat code touched; the chat is only linked into through the existing hand-off):
- lib/catalog.ts: 8 life-event topics, 18 service guides, 39 source documents (6 types, language versions, unit, dates, original link), 12 departments with units and short names. All sample content.
- Pages: /services (browse home), /topics/[topic], /services/[service], /documents (library with filters in the address), /documents/[doc], /search, /departments (A to Z), /departments/[id].
- Header: section links on browse pages, a Browse menu on the landing and chat, Menu on phones. Footer links to Services and Documents.
- Harness: scripts/browse-shots.mjs (10 shots, 1440 and 390, overflow and small-target check).

Round 2 scores, eyeballed (2 fresh critics, same model): median B01 7.9, B02 7.1, B03 7.25, B04 7.25, B05 7.55, B06 7.7, B07 7.1, B08 6.65.

Round 3 changes (the points both critics shared):
- Service guide: facts strip (how to apply, how long, fee with its source, last checked), a primary "Get Form K" button, "Run by" moved up on phones, "Shown in English" label.
- Service summaries in Sinhala and Tamil; "Shown in English" on English blocks; Tamil singular page; long Sinhala and Tamil brand names wait for wide screens on browse pages.
- Language versions now a compact EN · සිං · தமி label in every row at every width.
- Departments: a real A to Z, filed by the distinctive word, letter groups and a jump row; filter reads short names (IRD, DMT, Immigration). "Defence".
- Search: on the shared grid, breadcrumb Home > Search, topics as results, path and snippet with matched words, topics offered when nothing matches.
- Topic: the need is the heading, Ask card and departments in the rail, department hidden on rows when the topic has one.
- Library: keyword field, sort, type hidden when filtered, phone filters fold behind one button, chip row fades at the edge.
- Department: units are filter chips and every document has a unit; its own Ask placeholder.
- Document: "Updated" label, fallback notice above the title, no service chips.

Measured: no horizontal overflow at 390 or 1440 on any shot; small targets only the skip link and inline text links. Ask hand-off checked in a browser: the chip opens the chat with "Topic: Renew a passport" and the right answer. pnpm build and lint pass.

## Round 4 (15 Nov 2026)

User: "keep cooking"

Round 3 scores, eyeballed (2 fresh critics): median B01 8.5, B02 7.85, B03 8.35, B04 7.95, B05 7.9, B06 8.25, B07 7.55, B08 7.6.

Changes (shared points):
- Search on every browse page: a search button in the header (label shows on very wide screens), the search page focuses its field when empty, Services no longer lights up on search.
- One name per topic: the topic title heads the page, the need is its lede; departments shown as rows; Ask card under the documents.
- Search: whole-word highlights, service and document title matches ranked first, Ask is a quiet secondary button, date and languages separated.
- Rows: language versions by their own full names as plain text; one meta line (type, department, date, languages) that wraps without orphan dots; library and department rows say which services use the document.
- Document page: Details keeps only unit, published and format; one English notice; "More on this topic" instead of more from the department; no highlighted version card.
- Department page: unit select instead of chips, 18 px type subheads, newest first, contact with address and hours (top on phones, rail on desktop), topics in the rail.
- A to Z: the filing word in bold with the rest muted, full A to Z row with empty letters dimmed, counts on one line.
- Guide: the estimate note sits under the facts. Footer aligned with the page grid.

## Round 5 (15 Nov 2026, from 13:38)

Round 4 scores, eyeballed (2 fresh critics): median B01 7.95, B02 7.4, B03 7.85, B04 8.0, B05 7.8, B06 7.85, B07 7.7, B08 7.7. Critic A ran harsher than in round 3; B rose on search, department and A to Z.

Changes (shared points):
- Every task-like document now leads to a service: new guides for dual citizenship, marriage certificate copies, advertising on the railway and sending goods by train. Documents with no guide (acts, reports, notices) say "Not part of a service guide. It is kept here for reference."
- One name per topic everywhere: the topic title leads rows, headings, breadcrumbs and search; the need is the line beneath. "Permits and clearances" and a land need that no longer overlaps it.
- Guides answer in place: supporting documents listed, fees stated (sample figures, labelled), "Last checked" moved to the footnote, Run by first in the rail.
- Document page: "Last updated" or "Published" named under the title, both dates in Details, details card after the key points on phones, duplicate key point removed.
- Topic page: single column, "Run by" with links under the title, no near-empty rail.
- Search: path under the title, matched words highlighted in titles and snippets, field and results the same width.
- A to Z: Navy under N, Inland Revenue and Mahaweli filed by name, the 26 letters on one line.
- Document rows have chevrons; department document groups show counts.

Time check: 1 h 04 elapsed at the start of this round; floor 6 h.

## Round 6 (15 Nov 2026)

Round 5 scores, eyeballed (2 fresh critics): median B01 8.65, B02 8.1, B03 8.45, B04 8.0, B05 8.6, B06 8.55, B07 8.15, B08 8.65.

Changes (shared points):
- Header search is a labelled "Search" pill on wide screens, icon on phones.
- Search: topics titled by name with the need beneath; one meta line for every result (type, department, date, languages); neighbouring matched words highlighted as one span.
- Guide: the rail starts level with the title (Run by first); fee in plain text with a "See the fees" link; "Last checked" under the facts; facts strip as wide as the column.
- Topic: rail with the departments involved and related topics (shared-department first); services count beside the heading; travel need covers visitors.
- Document: "Summary written by the Government Information Center. The original document is the official version."; one Last updated (under the title); language column fixed width so titles align.
- Department: units listed in the rail with counts, each linking to ?unit= which the document list reads; rail headings in the text colour, not grey.
- Library: sort beside the count. Separators glued, dates never break. Footer links tighter.

## Round 7 (15 Nov 2026)

Round 6 scores, eyeballed (2 fresh critics): median B01 8.4, B02 8.05, B03 8.55, B04 8.25, B05 8.25, B06 8.25, B07 7.85, B08 8.2. A plateau around 8.2; critics now disagree on details (dates, where units go), so this round took only the points both raised.

Changes:
- Every document row says which services use it or "Reference only, not part of a service guide", on every list.
- Dates: "Updated" under the title, "First published" in Details. Unit in Details links to the department filtered to that unit; department in the meta line is a visible link; "More in Passports and travel" names its topic.
- Units: one row of linkable chips above the documents (?unit=), no dropdown, no second list.
- Phone header: a labelled Search button; dark mode moves into Menu on browse pages. No header search on the Services home or the search page (they have their own field).
- Rails widened (guide and topic 20 rem, document 22 rem). One sample disclaimer on guides. No count in the topic need line. "Shown in English" fallback sits under the title as plain text.
- A to Z: one list with letter dividers, filter as wide as the list.

## Round 8 (15 Nov 2026)

Round 7 scores, eyeballed (2 fresh critics): median B01 8.5, B02 8.55, B03 8.4, B04 8.2, B05 8.45, B06 8.55, B07 8.3, B08 8.65.

Changes (shared points):
- Labelled Search in the header on every browse page, including the Services home and the search page (shown as current there).
- Search: document results say what they are used for or "Reference only"; topics rank above documents.
- Guide: sources say "Also used for" and leave out the page's own service; multi-part fees on separate lines.
- Sinhala and Tamil "More about {topic}" headings built grammatically.
- Document page: "Open the original" right under the summary, key points after it, details after the services on phones; breadcrumb ends on the document; rail rows compact (title, type, date).
- List dates read "Updated 4 Aug 2026". Library count on its own line on phones, "Clear" shortened. Empty A to Z letters dimmed. Unit chips scroll instead of wrapping. Department Ask comes last on phones, after the topics.

## Rounds 9 and 10 (15 Nov 2026)

Round 8 medians: B01 8.55, B02 8.4, B03 8.65, B04 8.25, B05 8.2, B06 8.55, B07 8.05, B08 8.5.
Round 9 medians: B01 8.6, B02 8.45, B03 8.65, B04 8.25, B05 8.3, B06 8.45, B07 8.0, B08 8.45.

Round 9: search ranks services, then topics, then documents; acts show "Enacted 1902"; "Only used for this service" on guide sources; "Sep" not "Sept"; summary and key points in one block with a heading; units as wrapping chips (select on phones); topics before documents on phone department pages; library filters and sort on one row, Clear only past the type; search gets a side "Not sure where to look?" rail; tabs wrap on phones; phone Menu labelled; crest-only brand on narrow phones.
Round 10 (not scored): Sinhala and Tamil phone header keeps the Search label and shows the language as a short code; unit select at every width; long document groups show three rows and "Show all 5 forms"; no icon column on phone rows; rail titles wrap to three lines; Details stacked label over value; "Written by GIC from the original" caption under Summary; one English notice on Tamil documents; one assistant hand-off on search; wider Popular services column; live A to Z letters on a soft circle.

Plateau: medians have sat between 8.0 and 8.7 for four rounds while the critics' remaining points increasingly contradict each other (dates, where units go, eyebrow vs caption). Paused for the user's review of the direction before more rounds.
Open for the user: three topics have one service each (Health, Land and housing, Jobs in public service), an editorial call; Sinhala and Tamil strings are drafts.
