// Stills of the browse side for the cook loop.
// Run: node scripts/browse-shots.mjs r01   (server on PORT, default 3701)
import { chromium } from "playwright-core"
import { mkdirSync } from "node:fs"
import { homedir } from "node:os"

const round = process.argv[2] ?? "r00"
const base = `http://localhost:${process.env.PORT ?? 3701}`
const out = `cook/stills/${round}`
mkdirSync(out, { recursive: true })

const SHOTS = [
  ["B01", "/en/services"],
  ["B02", "/en/topics/travel"],
  ["B03", "/en/services/renew-passport"],
  ["B04", "/en/search?q=season+ticket"],
  ["B05", "/en/documents?type=form"],
  ["B06", "/en/documents/passport-form-k"],
  ["B07", "/en/departments/railways"],
  ["B08", "/en/departments"],
  ["B01-si", "/si/services"],
  ["B06-ta", "/ta/documents/railway-form-2-10"],
]

const browser = await chromium.launch({
  executablePath: `${homedir()}/Library/Caches/ms-playwright/chromium-1243/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`,
})
for (const [w, h, tag] of [[1440, 900, "d"], [390, 844, "m"]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: tag === "m" ? 2 : 1 })
  const p = await ctx.newPage()
  for (const [id, path] of SHOTS) {
    await p.goto(base + path, { waitUntil: "networkidle" })
    await p.waitForTimeout(300)
    await p.screenshot({ path: `${out}/${id}-${tag}.png`, fullPage: true })
    const report = await p.evaluate(() => {
      const over = document.documentElement.scrollWidth - document.documentElement.clientWidth
      const small = [...document.querySelectorAll("a, button, select, input")]
        .filter((el) => {
          const r = el.getBoundingClientRect()
          return r.width > 0 && r.height > 0 && (r.height < 40 || r.width < 40) && getComputedStyle(el).visibility !== "hidden"
        })
        .map((el) => (el.textContent || el.getAttribute("aria-label") || el.tagName).trim().slice(0, 30))
      return { over, small: small.slice(0, 6) }
    })
    if (report.over > 0 || report.small.length) console.log(id, tag, JSON.stringify(report))
  }
  await ctx.close()
}
await browser.close()
console.log("stills in", out)
