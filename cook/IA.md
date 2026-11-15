# GIC browse structure (draft for review)

## The problem with staging

Staging is organised the way content arrives: Department, then Sub-department, then a flat list of scraped articles. A citizen must already know which department and which internal unit owns their task, and then read raw scrapes. See cook/STAGING.md.

## Principle

Three ways in, one set of content underneath:

1. **Ask** (the assistant, unchanged).
2. **Browse by need**: life-event topics, then services.
3. **Look it up**: search across services, documents and departments, and a document library with filters.

Departments stay, but as an A to Z index and as a filter, never as the only path.

## Content model

| Layer | What it is | Example | Who writes it |
|---|---|---|---|
| Topic | A life event or need, in the citizen's words | "Passports and travel" (I'm travelling abroad) | GIC editors, fixed list of 8 |
| Service guide | One task, short and curated: who it is for, steps, what you need, where to go, sources | "Renew a passport" | GIC editors, built from documents |
| Source document | An official form, guide, notice, FAQ, act or report, with its department, date, language versions and the original link | "Form K: Application for a passport" | Departments, ingested |
| Department | Who owns services and documents, with its units | "Department of Immigration and Emigration" | Directory |

Every service guide lists its source documents. Every document says which services use it. The assistant answers from the same documents, and every guide and document can hand a question to the assistant ("Ask about this").

Document types (replacing WEB CONTENT / DOCUMENT / FAQ): Form, Guide, Notice, Questions and answers, Act or regulation, Report.

Languages: the interface is trilingual. A document shows which language versions exist (English, සිංහල, தமிழ்); the citizen's language opens first, otherwise English, labelled.

## Sitemap

```
/[lang]                        Ask (landing, unchanged)
/[lang]/chat                   Ask (chat, unchanged)
/[lang]/services               Browse home: search, 8 topics, popular services, links to documents and departments
/[lang]/topics/[topic]          Topic: its services, then its documents
/[lang]/services/[service]     Service guide
/[lang]/documents              Document library: filter by type, department, language, topic
/[lang]/documents/[doc]        Document page
/[lang]/search?q=              Results across services, documents and departments, with tabs and counts
/[lang]/departments            Departments A to Z
/[lang]/departments/[id]       Department: services, documents by type, units as a filter
```

## Navigation

- Header on browse pages: Ask, Services, Documents, Departments, then theme and language. Phone: one "Menu" button.
- Header on the landing and chat keeps its look; a single "Browse" menu sits before the theme toggle so the browse side is one tap away.
- Breadcrumbs on every browse page, always ending at the citizen's task, never at an internal unit.
- Every service and document page ends with "Ask about this", which opens the assistant with the context already set.

## What changes from staging

| Staging | Proposed |
|---|---|
| Department, then sub-department, then articles | Topic, then service; departments as an index and filter |
| Department-name search only | One search across services, documents and departments |
| Badges WEB CONTENT, DOCUMENT, FAQ in mono caps | Six plain document types in sentence case |
| One row per language version | One document, its versions side by side |
| Raw scrape on the article page | Summary, key points and the original file, with provenance |
| No link to the assistant from content | "Ask about this" on every guide and document |
