// Builds the gold and neutral ramps around the pinned brand colour #FFC700.
// Run: node scripts/palette.mjs
import { oklch, formatHex, wcagContrast, clampChroma } from "culori"

const brand = oklch("#FFC700")
const H = brand.h
console.log("brand oklch", brand.l.toFixed(3), brand.c.toFixed(3), H.toFixed(1))

// Gold: one hue, chroma peaks mid-ramp, finer steps at the light end.
// The brand is pinned on 400 (its own lightness), so that step is exact.
const gold = {
  50: [0.985, 0.03], 100: [0.96, 0.07], 200: [0.925, 0.12], 300: [0.89, 0.16],
  400: null, 500: [0.78, 0.165], 600: [0.68, 0.145], 700: [0.56, 0.12],
  800: [0.45, 0.095], 900: [0.36, 0.075], 950: [0.26, 0.055],
}
// Neutral: the same hue at a chroma too low to name, so greys sit in gold's family.
const neutral = {
  0: [1, 0], 50: [0.985, 0.004], 100: [0.965, 0.006], 200: [0.925, 0.008], 300: [0.87, 0.01],
  400: [0.72, 0.012], 500: [0.57, 0.012], 600: [0.46, 0.012], 700: [0.37, 0.011],
  800: [0.27, 0.01], 900: [0.2, 0.008], 950: [0.15, 0.006],
}
const hex = ([l, c]) => formatHex(clampChroma({ mode: "oklch", l, c, h: H }, "oklch"))
const out = {}
for (const [k, v] of Object.entries(gold)) out[`gold-${k}`] = v ? hex(v) : "#ffc700"
for (const [k, v] of Object.entries(neutral)) out[`neutral-${k}`] = hex(v)
for (const [k, v] of Object.entries(out)) console.log(`  --${k}: ${v};`)

const pairs = [
  ["light body: neutral-950 on neutral-50", "neutral-950", "neutral-50"],
  ["light muted: neutral-600 on neutral-50", "neutral-600", "neutral-50"],
  ["light muted on card: neutral-600 on neutral-0", "neutral-600", "neutral-0"],
  ["light muted on muted: neutral-600 on neutral-100", "neutral-600", "neutral-100"],
  ["solid: neutral-950 on gold-400 (brand)", "neutral-950", "gold-400"],
  ["solid hover: neutral-950 on gold-500", "neutral-950", "gold-500"],
  ["citizen bubble: gold-950 on gold-100", "gold-950", "gold-100"],
  ["light accent text: gold-800 on neutral-50", "gold-800", "neutral-50"],
  ["light border vs page (non-text 3:1 not required): neutral-300 on neutral-50", "neutral-300", "neutral-50"],
  ["light focus ring: neutral-950 on neutral-50", "neutral-950", "neutral-50"],
  ["dark body: neutral-50 on neutral-950", "neutral-50", "neutral-950"],
  ["dark muted: neutral-400 on neutral-950", "neutral-400", "neutral-950"],
  ["dark muted on card: neutral-400 on neutral-900", "neutral-400", "neutral-900"],
  ["dark accent text / ring: gold-400 on neutral-950", "gold-400", "neutral-950"],
  ["dark citizen bubble: gold-100 on gold-950", "gold-100", "gold-950"],
  ["dark muted on bubble-ish: neutral-400 on neutral-800", "neutral-400", "neutral-800"],
]
for (const [name, a, b] of pairs) console.log(wcagContrast(out[a], out[b]).toFixed(2).padStart(6), name)
