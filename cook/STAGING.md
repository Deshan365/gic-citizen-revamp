# How staging works (studied 15 Nov 2026, phone width)

Shots: cook/refs/S01 home, S02 menu, S03 departments, S04 department with a sub-department open, S05 web-content article, S06 FAQ article, S07 PDF document article.

- Navigation: hamburger drawer with Home, Departments, About. Header: emblem, dark mode, language globe. A chat bubble button floats on every page.
- Home: "Find Government Services", one ask box ("Ask AI") and six question chips that open /en/chat?q=...
- Departments: one flat list of 11 cards (two are "Test Department"), each with a sub-department count. The only search filters department names.
- Department page: sub-departments as accordions, each with an article count ("16 articles"). Opening one lists every article flat.
- Article rows: source title ("Acts", "FAQ", "Annual Reports", "test-සිංහල"), a language code (EN, SI, TA) and a type badge in mono caps (WEB CONTENT, DOCUMENT, FAQ). No dates, no summary, no grouping.
- Article page: back link, title, department / sub-department path, language and date. The body is the raw ingest: "Scraped Content", the source URL, the whole source page text including the site's own menus, related links and "Links (23 found)". PDFs show extracted text per page, and Sinhala extraction is garbled (legacy font encoding).
- Article links drop the language prefix (/departments/... not /en/departments/...).
- What a citizen must know to find anything: which department, then which sub-department (internal names such as "Chief Engineer – Motive Power Sub-Depart", truncated).

Takeaways: the structure mirrors the ingest pipeline and the org chart, not citizen tasks. Documents have no provenance panel, no language versions side by side, no type filter, no cross-department search and no way to ask about a document.
