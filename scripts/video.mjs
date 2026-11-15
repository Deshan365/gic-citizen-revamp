// Real-time capture of the landing-to-chat move, the stream and the way back.
// Run: node scripts/video.mjs r31 [light]   -> cook/video/rNN/*.webm and frame sheets
import { chromium } from "playwright-core"
import { mkdirSync, renameSync } from "node:fs"
import { homedir } from "node:os"

const round = process.argv[2] ?? "r00"
const theme = process.argv[3] ?? "dark"
/* "back" ends with the browser's back button, "newchat" with New chat. */
const ending = process.argv[4] ?? "back"
const base = `http://localhost:${process.env.PORT ?? 3701}`
const out = `cook/video/${round}`
mkdirSync(out, { recursive: true })

const browser = await chromium.launch({
  executablePath: `${homedir()}/Library/Caches/ms-playwright/chromium-1243/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`,
})
const context = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  recordVideo: { dir: out, size: { width: 1280, height: 800 } },
})
await context.addInitScript((t) => localStorage.setItem("theme", t), theme)
const p = await context.newPage()
await p.goto(`${base}/en`, { waitUntil: "networkidle" })
await p.waitForTimeout(1800)
await p.locator("textarea").click()
await p.keyboard.type("How do I renew my passport?", { delay: 25 })
await p.waitForTimeout(400)
const t0 = Date.now()
await p.keyboard.press("Enter")
await p.waitForTimeout(8000)
await p.getByRole("button", { name: "Good answer" }).first().click()
await p.waitForTimeout(1200)
await p.keyboard.press("Escape")
await p.waitForTimeout(600)
if (ending === "newchat") {
  await p.getByRole("button", { name: "New chat" }).click()
  await p.waitForTimeout(500)
  await p.getByRole("alertdialog").getByRole("button", { name: "Start new chat" }).click()
  await p.waitForTimeout(1800)
  console.log("url after new chat", p.url())
} else {
  await p.goBack()
  await p.waitForTimeout(1500)
}
const video = p.video()
await context.close()
await browser.close()
const file = `${out}/${theme}${ending === "back" ? "" : "-" + ending}.webm`
renameSync(await video.path(), file)
console.log("video", file, "send at", ((t0 - 0) / 1000).toFixed(0))
