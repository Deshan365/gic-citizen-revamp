# GIC citizen portal: change log

What changed in the prototype, newest first, with the commit for each change.

## 3 December 2026

On the branch `feature/chat-download`. Commit `64543a3`

### Feedback
- A chosen thumb is now filled in.
- The circle behind a thumb is no longer cut off.
- "Share more feedback" now changes the same pop-up into the form. The separate dialog is gone.
- A good answer asks for a comment.
- A bad answer asks for a reason, a comment or both. The reasons are: wrong answer, unclear answer, asking for personal details, not what I asked and other.
- What you typed is kept if you close the pop-up by accident.
- The reasons are now a simple list, and the form is tidier. Commit `214b081`
- A line above Submit says that submitting shares the conversation for audit. "Your privacy" says it too. Commit `214b081`

### Answer buttons
- Copy is now an icon, like Download. It turns into a tick when you copy.
- All four buttons have the same size, spacing and hover colour.

### Downloads
- Download saves one question and its answer as a PDF. It replaces Print.
- Export chat saves the whole chat as a PDF.
- Both files are made in the browser. Nothing is sent anywhere.

### Header
- The Tamil header no longer runs off the right side of the screen.
- New chat shows its name when you hover over it.

### Dark mode
- Dark mode no longer turns itself off when a page loads. Commit `7180fbf`
- Dark mode stays on when you change language. Commit `7180fbf`

### Still to do
- Nothing is shared in this prototype. The real system must send the conversation for the audit notice to be true.
- A native speaker needs to check the new Sinhala and Tamil words.
- Safari, Firefox and screen readers are not tested yet.
- The PDFs have no accessibility tags yet.

## 16 November 2026

Commit `778e31c`

### One header for every page
- The chat and the browse pages now share one header.
- The language menu and the light or dark button are back on desktop.
- The header reaches the screen edges, up to 1440 px wide.
- The section links no longer shift when you pick one.
- Tamil pages fit on a 320 px screen.

## 15 November 2026

### Chat
- The chat no longer bounces while an answer appears. Commit `764b13b`
- Progress shows on one line: thinking, searching and writing. Commit `1483768`
- The question box stops at 1,000 characters and says so. Personal details warnings are more accurate. Commit `052c688`
- "Your privacy" and "How it works" open as short dialogs. Commit `5ad56dd`

### Browse pages
- New pages for services, topics, documents, departments and search. Commit `4fcf444`

### Header and menu
- The national emblem replaces the placeholder. Commit `39e208b`
- The menu has its own design, with search at the top. Commit `4a7ffda`
- The section links moved to the centre of the header. Commit `052c688`
- The menu became a floating card. Later replaced by `4a7ffda`. Commit `8673f3d`
- The header became simpler, with a plus icon for New chat. Commit `946aa70`

### Light and dark
- The site opens in light mode for everyone. Commit `7820c6d`
- A console error in the theme code is fixed. Commit `d488d6b`

### Documents for developers
- The developer handover was added, then updated. Commits `8f2cff3` and `1b277cf`

### First version
- The assistant: landing page, chat, feedback and warnings in English, Sinhala and Tamil. Commit `b10c79d`
