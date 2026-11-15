// Cook harness: fixed shots of the landing, the chat and the move between them.
// Run: node scripts/shots.mjs r01   (dev server on PORT, default 3701)
import { chromium } from "playwright-core"
import { mkdirSync } from "node:fs"
import { execFileSync } from "node:child_process"
import { homedir } from "node:os"

const round = process.argv[2] ?? "r00"
const base = `http://localhost:${process.env.PORT ?? 3701}`
const out = `cook/stills/${round}`
mkdirSync(out, { recursive: true })

const executablePath =
  process.env.CHROME ??
  `${homedir()}/Library/Caches/ms-playwright/chromium-1243/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`
const browser = await chromium.launch({ executablePath })

async function page(width, height, theme = process.env.THEME ?? "dark") {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 })
  await context.addInitScript((t) => localStorage.setItem("theme", t), theme)
  return context.newPage()
}
const settle = (p, ms = 2200) => p.waitForTimeout(ms)
const sheet = () =>
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-pattern_type", "glob", "-i", `${out}/S04-*ms.png`,
    "-vf", "scale=960:-1,tile=5x2:padding=8:color=0x888888", "-frames:v", "1", `${out}/S04-sheet.jpg`])

// S01: landing, desktop, dark
let p = await page(1440, 900)
p.on("pageerror", (e) => console.log("pageerror:", e.message.slice(0, 200)))
p.on("console", (m) => m.type() === "error" && console.log("console:", m.text().slice(0, 200)))
await p.goto(`${base}/en`, { waitUntil: "networkidle" })
await settle(p)
await p.screenshot({ path: `${out}/S01.png` })

// S04: the move to chat, paused and stepped so each frame is exact
await p.locator("textarea").fill("How do I renew my passport?")
await p.waitForTimeout(200)
const STEPS = [0, 60, 120, 180, 240, 300, 360, 420, 480, 600]
await p.evaluate(async () => {
  window.__vt = undefined
  const field = document.querySelector("textarea")
  field.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }))
  for (let i = 0; i < 200 && !window.__vt; i++) await new Promise((r) => setTimeout(r, 5))
  await window.__vt.ready
  // The move itself plus the thread lines that arrive during it.
  for (let i = 0; i < 4; i++) await new Promise((r) => requestAnimationFrame(r))
  window.__anims = document.getAnimations().filter(
    (a) =>
      a.effect?.pseudoElement?.startsWith("::view-transition") ||
      ["rise-in", "message-in-rise", "message-in-sharpen"].includes(a.animationName)
  )
  window.__anims.forEach((a) => a.pause())
})
for (const [i, time] of STEPS.entries()) {
  await p.evaluate((ms) => window.__anims.forEach((a) => (a.currentTime = ms)), time)
  await p.screenshot({ path: `${out}/S04-${String(i).padStart(2, "0")}-${time}ms.png` })
}
await p.evaluate(() => window.__anims.forEach((a) => a.finish()))
// S16: mid-stream, then S03 once the answer has landed
await p.waitForTimeout(3600)
await p.screenshot({ path: `${out}/S16-streaming.png` })
await p.waitForTimeout(3600)
await p.screenshot({ path: `${out}/S03.png` })
// S14: thumbs up, its thank-you, then the longer form
await p.getByRole("button", { name: "Good answer" }).first().click()
await p.waitForTimeout(450)
await p.screenshot({ path: `${out}/S14-thanks.png` })
await p.getByRole("button", { name: "Share more feedback" }).click()
await p.waitForTimeout(450)
await p.locator("[role=dialog] textarea").fill("Clear steps, thank you.")
await p.waitForTimeout(250)
await p.screenshot({ path: `${out}/S15-form.png` })
await p.keyboard.press("Escape")
await p.waitForTimeout(400)
// Back to the landing, mid-way and settled
await p.goBack()
await p.waitForTimeout(260)
await p.screenshot({ path: `${out}/S06-back-mid.png` })
await settle(p, 1200)
await p.screenshot({ path: `${out}/S06-back.png` })
await p.context().close()

// S02: landing, phone, dark
p = await page(390, 844)
await p.goto(`${base}/en`, { waitUntil: "networkidle" })
await settle(p)
await p.screenshot({ path: `${out}/S02.png` })
await p.context().close()

// S05: landing, desktop, light
p = await page(1440, 900, "light")
await p.goto(`${base}/en`, { waitUntil: "networkidle" })
await settle(p)
await p.screenshot({ path: `${out}/S05.png` })
await p.context().close()

// S07, S08: Sinhala and Tamil landings
for (const [name, lang] of [["S07", "si"], ["S08", "ta"]]) {
  p = await page(1440, 900)
  await p.goto(`${base}/${lang}`, { waitUntil: "networkidle" })
  await settle(p)
  await p.screenshot({ path: `${out}/${name}.png` })
  await p.context().close()
}

// S10 to S13: the notice tray, the language menu and the phone chat
p = await page(1440, 900)
await p.goto(`${base}/en`, { waitUntil: "networkidle" })
await settle(p, 1800)
await p.locator("textarea").fill("My name is Nimal Perera and my NIC is 199012345678, how do I renew my passport?")
await p.waitForTimeout(400)
await p.screenshot({ path: `${out}/S10-personal.png` })
await p.locator("textarea").fill("x".repeat(1034))
await p.waitForTimeout(400)
await p.screenshot({ path: `${out}/S11-limit.png` })
await p.context().close()
p = await page(390, 844)
await p.goto(`${base}/en`, { waitUntil: "networkidle" })
await settle(p, 1500)
await p.getByRole("button", { name: /Language/ }).click()
await p.waitForTimeout(400)
await p.screenshot({ path: `${out}/S12-menu.png` })
await p.keyboard.press("Escape")
await p.locator("textarea").fill("How do I renew my passport?")
await p.keyboard.press("Enter")
await p.waitForTimeout(7500)
await p.screenshot({ path: `${out}/S13-phone-chat.png` })
await p.context().close()

// S09: the tightest case, Sinhala at 320 wide. Measured, not eyeballed.
for (const lang of ["en", "si", "ta"]) {
  p = await page(320, 640)
  await p.goto(`${base}/${lang}`, { waitUntil: "networkidle" })
  await settle(p, 1500)
  const m = await p.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    small: [...document.querySelectorAll("a,button,textarea")]
      // The textarea is one line; its whole left side of the box is the tap area.
      .filter((e) => e.tagName !== "TEXTAREA")
      .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 1 && (r.height < 43.5 || r.width < 43.5) })
      .map((e) => (e.innerText || e.getAttribute("aria-label") || e.tagName).slice(0, 24)),
  }))
  console.log(`320px ${lang}: horizontal overflow ${m.overflow}px, targets under 44px: ${JSON.stringify(m.small)}`)
  if (lang === "si") await p.screenshot({ path: `${out}/S09.png` })
  await p.context().close()
}

await browser.close()
sheet()
console.log("stills in", out)
