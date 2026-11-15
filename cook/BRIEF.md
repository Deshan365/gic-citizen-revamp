# Brief: GIC browse, services and documents

Target: the browse side of the GIC citizen portal: how people find services, departments and the government documents the assistant answers from. Real pages in this prototype plus a short write-up of the structure (cook/IA.md). Stack: the existing Next 16 + shadcn app.
References: cook/refs/S01 to S07 (staging today: what to improve on), cook/refs/R01 onward (Mobbin screens: same quality, own style, never copied 1:1).
Bar: 9/10 by fresh-critic median, phone (390) and desktop (1440), per screen: findability, hierarchy and layout, typography and copy, trilingual fit, polish and motion, consistency with the landing and chat.
Calibration offset: none yet.
Rules:
- DO NOT TOUCH ANY OF THE AI-CHAT CODE: components/gic/assistant.tsx, chat.tsx, feedback.tsx, stream.tsx, info-dialogs.tsx, lib/assistant.ts, lib/pii.ts and the chat motion in globals.css stay as they are. Browse pages may link into the chat (/[lang]/chat?q= or the existing ask-about hand-off) without changing it.
- Light mode is the default everywhere.
- Gold #FFC700 monochrome palette, Google Sans, existing tokens. Default slop ban list, no em dashes, no Oxford comma.
- Primary way in: search plus life-event topics; departments are a secondary A to Z index.
- Content model: service guides (citizen task, curated), source documents (forms, PDFs, notices, FAQs with department, date, language versions and original link) and "Ask about this" into the chat.
- Data: realistic mock set from staging's real departments, about 40 documents, no live API.
- Trilingual interface; a document shows which language versions exist; a missing version falls back to English, labelled.
- Header links lead to the browse side; landing and chat stay exactly as they are.
Time: floor 6h. Started: 2026-11-15 12:34 +0530.
Usage: 5h window, about 20% per hour, never 100%.
Deliverable: approved stills, then the pages live on personal Vercel.
Permissions: Mobbin research yes; deploy to personal Vercel after the user approves the stills; push to GitHub only after the user has seen the diff. Never the gov-tech Vercel team.
User's words: "Next we need to figure out how the GIC looks and works, not the chat but the data sources and how the navigation works. First look at how staging works. Use mobbin to find UI that works well for this. We need to figure how to structure the navigation and discoverability of the documents." "DO NOT TOUCH ANY OF THE AI- CHAT CODE" "Yes, use defaults"
