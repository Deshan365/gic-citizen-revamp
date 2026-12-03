/**
 * Turns an answer, or a whole chat, into a PDF in the citizen's own browser.
 * Nothing is sent anywhere.
 *
 * The browser draws each page, because it shapes Sinhala and Tamil correctly
 * and PDF libraries in JavaScript do not. The same words are then laid over
 * the page as invisible text, so the file can still be searched, copied and
 * read aloud. Links are real links.
 */

export type PdfBlock =
  | { kind: "label" | "question" | "text" | "note"; text: string }
  | { kind: "fact"; label: string; text: string }
  | { kind: "step"; n: number; text: string }
  | { kind: "link"; text: string; href?: string }
  | { kind: "rule" }

export type PdfDoc = {
  lang: string
  title: string
  subtitle: string
  blocks: PdfBlock[]
  footer: string
}

/* A4 in points, and how many pixels are drawn for each point. */
const W = 595
const H = 842
const SCALE = 2.5
const MARGIN = 56
const WIDTH = W - MARGIN * 2
const BOTTOM = H - 84

const INK = "#1c1917"
const MUTED = "#57534e"
const LINE = "#d6d3d1"

type Style = { size: number; weight: 400 | 500; color: string; leading: number }

const STYLES: Record<"title" | "label" | "question" | "text" | "note", Style> =
  {
    title: { size: 18, weight: 500, color: INK, leading: 1.4 },
    label: { size: 9.5, weight: 400, color: MUTED, leading: 1.5 },
    question: { size: 13, weight: 500, color: INK, leading: 1.5 },
    text: { size: 11.5, weight: 400, color: INK, leading: 1.6 },
    note: { size: 9.5, weight: 400, color: MUTED, leading: 1.5 },
  }

type Run = { text: string; x: number; y: number; width: number; size: number }
type Link = {
  href: string
  x: number
  y: number
  width: number
  height: number
}
type Page = { canvas: HTMLCanvasElement; runs: Run[]; links: Link[] }

/** Splits into the smallest pieces a line may break between. */
function graphemes(text: string, lang: string) {
  if (typeof Intl.Segmenter === "undefined") return [...text]
  return [
    ...new Intl.Segmenter(lang, { granularity: "grapheme" }).segment(text),
  ].map((s) => s.segment)
}

function wrap(
  ctx: CanvasRenderingContext2D,
  text: string,
  width: number,
  lang: string
) {
  const lines: string[] = []
  for (const paragraph of text.split("\n")) {
    let line = ""
    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      const next = line ? `${line} ${word}` : word
      if (ctx.measureText(next).width <= width) {
        line = next
        continue
      }
      if (line) lines.push(line)
      line = ""
      /* A word wider than the page, such as a web address, breaks anywhere. */
      for (const g of graphemes(word, lang)) {
        if (line && ctx.measureText(line + g).width > width) {
          lines.push(line)
          line = ""
        }
        line += g
      }
    }
    lines.push(line)
  }
  return lines
}

async function draw(doc: PdfDoc): Promise<Page[]> {
  const family = getComputedStyle(document.body).fontFamily
  const font = (s: Style) => `${s.weight} ${s.size}px ${family}`

  /* Scripts load as they are needed, so ask for every letter first. */
  const all = [
    doc.title,
    doc.subtitle,
    doc.footer,
    ...doc.blocks.map((b) =>
      b.kind === "rule"
        ? ""
        : b.kind === "fact"
          ? `${b.label} ${b.text}`
          : b.text
    ),
  ].join(" ")
  await Promise.all(
    ([400, 500] as const).map((w) =>
      document.fonts.load(`${w} 16px ${family}`, all)
    )
  )

  const pages: Page[] = []
  let page: Page
  let ctx: CanvasRenderingContext2D
  let y = 0

  function addPage() {
    const canvas = document.createElement("canvas")
    canvas.width = W * SCALE
    canvas.height = H * SCALE
    const context = canvas.getContext("2d")
    if (!context) throw new Error("No canvas")
    ctx = context
    ctx.scale(SCALE, SCALE)
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, W, H)
    ctx.textBaseline = "alphabetic"
    page = { canvas, runs: [], links: [] }
    pages.push(page)
    y = MARGIN
  }

  function put(text: string, s: Style, x: number, baseline: number) {
    ctx.font = font(s)
    ctx.fillStyle = s.color
    ctx.fillText(text, x, baseline)
    const width = ctx.measureText(text).width
    if (text) page.runs.push({ text, x, y: baseline, width, size: s.size })
    return width
  }

  function need(height: number) {
    if (y + height > BOTTOM) addPage()
  }

  /* Wrapped lines from the current height down; returns nothing. */
  function write(text: string, s: Style, indent = 0, href?: string) {
    ctx.font = font(s)
    const height = s.size * s.leading
    for (const line of wrap(ctx, text, WIDTH - indent, doc.lang)) {
      need(height)
      const x = MARGIN + indent
      const baseline = y + height * 0.72
      const width = put(line, s, x, baseline)
      if (href) {
        ctx.fillRect(x, baseline + 2, width, 0.7)
        page.links.push({ href, x, y, width, height })
      }
      y += height
    }
  }

  function rule() {
    ctx.fillStyle = LINE
    ctx.fillRect(MARGIN, y, WIDTH, 0.75)
  }

  addPage()
  write(doc.title, STYLES.title)
  write(doc.subtitle, STYLES.note)
  y += 10
  rule()
  y += 18

  for (const b of doc.blocks) {
    if (b.kind === "rule") {
      /* A line between two questions, never alone at the top of a page. */
      y += 14
      need(70)
      if (y > MARGIN) {
        rule()
        y += 18
      }
    } else if (b.kind === "label") {
      y += 6
      /* Keep a label with the first lines of what it names. */
      need(60)
      write(b.text, STYLES.label)
    } else if (b.kind === "fact") {
      const label = { ...STYLES.text, color: MUTED }
      const height = label.size * label.leading
      ctx!.font = font(label)
      /* Beside its label when the label is short, under it when not. */
      if (ctx!.measureText(b.label).width <= 118) {
        need(height)
        put(b.label, label, MARGIN, y + height * 0.72)
        write(b.text, STYLES.text, 130)
      } else {
        write(b.label, label)
        write(b.text, STYLES.text)
      }
    } else if (b.kind === "step") {
      const height = STYLES.text.size * STYLES.text.leading
      need(height)
      put(`${b.n}.`, STYLES.text, MARGIN, y + height * 0.72)
      write(b.text, STYLES.text, 22)
    } else if (b.kind === "link") {
      write(b.text, STYLES.text, 0, b.href)
    } else {
      write(b.text, STYLES[b.kind])
      y += b.kind === "note" ? 2 : 5
    }
  }

  /* The footer goes on once the number of pages is known. */
  pages.forEach((p, i) => {
    page = p
    ctx = p.canvas.getContext("2d")!
    y = H - 64
    rule()
    const s = STYLES.note
    const n = `${i + 1} / ${pages.length}`
    ctx.font = font(s)
    const lines = wrap(ctx, doc.footer, WIDTH - 60, doc.lang).slice(0, 2)
    lines.forEach((line, k) =>
      put(line, s, MARGIN, H - 46 + k * s.size * s.leading)
    )
    ctx.font = font(s)
    put(n, s, W - MARGIN - ctx.measureText(n).width, H - 46)
  })
  return pages
}

const hex = (text: string) => {
  let out = ""
  for (let i = 0; i < text.length; i++)
    out += text.charCodeAt(i).toString(16).padStart(4, "0")
  return out
}

/** Any text as a PDF string: UTF-16 with a byte order mark. */
const pdfText = (text: string) => `<feff${hex(text)}>`

const num = (n: number) => n.toFixed(2)

async function jpeg(canvas: HTMLCanvasElement): Promise<Uint8Array> {
  const blob = await new Promise<Blob | null>((done) =>
    canvas.toBlob(done, "image/jpeg", 0.88)
  )
  if (!blob) throw new Error("No image")
  return new Uint8Array(await blob.arrayBuffer())
}

/**
 * Letters for the invisible layer. Every code is its own UTF-16 unit, half an
 * em wide, and each run is stretched to the width of the words under it.
 */
const TO_UNICODE = `/CIDInit /ProcSet findresource begin
12 dict begin
begincmap
/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def
/CMapName /Adobe-Identity-UCS def
/CMapType 2 def
1 begincodespacerange
<0000> <ffff>
endcodespacerange
${[0, 100, 200]
  .map((from) => {
    const rows = Array.from({ length: Math.min(100, 256 - from) }, (_, i) => {
      const b = (from + i).toString(16).padStart(2, "0")
      return `<${b}00> <${b}ff> <${b}00>`
    })
    return `${rows.length} beginbfrange\n${rows.join("\n")}\nendbfrange`
  })
  .join("\n")}
endcmap
CMapName currentdict /CMap defineresource pop
end
end`

function assemble(doc: PdfDoc, pages: Page[], images: Uint8Array[]): Blob {
  const parts: Uint8Array[] = []
  const offsets: number[] = []
  const encoder = new TextEncoder()
  let length = 0
  const add = (data: string | Uint8Array) => {
    const bytes = typeof data === "string" ? encoder.encode(data) : data
    parts.push(bytes)
    length += bytes.length
  }
  const object = (id: number, body: () => void) => {
    offsets[id] = length
    add(`${id} 0 obj\n`)
    body()
    add("\nendobj\n")
  }
  const stream = (dict: string, data: string | Uint8Array) => {
    const bytes = typeof data === "string" ? encoder.encode(data) : data
    add(`<< ${dict} /Length ${bytes.length} >>\nstream\n`)
    add(bytes)
    add("\nendstream")
  }

  /* 1 catalog, 2 page list, 3 to 6 the font, 7 details, then three per page. */
  const FIRST = 8
  add("%PDF-1.7\n%âãÏÓ\n")
  object(1, () =>
    add(
      `<< /Type /Catalog /Pages 2 0 R /Lang (${doc.lang}) /ViewerPreferences << /DisplayDocTitle true >> >>`
    )
  )
  object(2, () =>
    add(
      `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${FIRST + i * 3} 0 R`).join(" ")}] >>`
    )
  )
  object(3, () =>
    add(
      "<< /Type /Font /Subtype /Type0 /BaseFont /Helvetica /Encoding /Identity-H /DescendantFonts [4 0 R] /ToUnicode 6 0 R >>"
    )
  )
  object(4, () =>
    add(
      "<< /Type /Font /Subtype /CIDFontType2 /BaseFont /Helvetica /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor 5 0 R /DW 500 /CIDToGIDMap /Identity >>"
    )
  )
  object(5, () =>
    add(
      "<< /Type /FontDescriptor /FontName /Helvetica /Flags 32 /FontBBox [0 -250 1000 900] /ItalicAngle 0 /Ascent 900 /Descent -250 /CapHeight 700 /StemV 80 >>"
    )
  )
  object(6, () => stream("", TO_UNICODE))
  object(7, () =>
    add(`<< /Title ${pdfText(doc.title)} /Creator ${pdfText(doc.title)} >>`)
  )

  pages.forEach((p, i) => {
    const id = FIRST + i * 3
    const links = p.links
      .map(
        (l) =>
          `<< /Type /Annot /Subtype /Link /Border [0 0 0] /Rect [${num(l.x)} ${num(H - l.y - l.height)} ${num(l.x + l.width)} ${num(H - l.y)}] /A << /S /URI /URI (${encodeURI(l.href).replace(/[()\\]/g, "\\$&")}) >> >>`
      )
      .join(" ")
    object(id, () =>
      add(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im ${id + 2} 0 R >> /Font << /F 3 0 R >> >> /Contents ${id + 1} 0 R /Annots [${links}] >>`
      )
    )
    const text = p.runs
      .map((r) => {
        const natural = r.text.length * 0.5 * r.size
        return `BT 3 Tr /F ${num(r.size)} Tf ${num((r.width / natural) * 100)} Tz 1 0 0 1 ${num(r.x)} ${num(H - r.y)} Tm <${hex(r.text)}> Tj ET`
      })
      .join("\n")
    object(id + 1, () => stream("", `q ${W} 0 0 ${H} 0 0 cm /Im Do Q\n${text}`))
    object(id + 2, () =>
      stream(
        `/Type /XObject /Subtype /Image /Width ${p.canvas.width} /Height ${p.canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode`,
        images[i]
      )
    )
  })

  const start = length
  add(
    `xref\n0 ${offsets.length}\n0000000000 65535 f \n${offsets
      .slice(1)
      .map((o) => `${String(o).padStart(10, "0")} 00000 n \n`)
      .join(
        ""
      )}trailer\n<< /Size ${offsets.length} /Root 1 0 R /Info 7 0 R >>\nstartxref\n${start}\n%%EOF`
  )
  return new Blob(parts as BlobPart[], { type: "application/pdf" })
}

export async function makePdf(doc: PdfDoc): Promise<Blob> {
  const pages = await draw(doc)
  const images = await Promise.all(pages.map((p) => jpeg(p.canvas)))
  return assemble(doc, pages, images)
}

export function saveFile(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = name
  document.body.append(a)
  a.click()
  a.remove()
  /* Some phones read the file after the click, so it is kept for a while. */
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000)
}
