/**
 * A quick check, in the browser, for personal details a citizen may type into
 * a question by mistake. It only decides whether to show a reminder; nothing
 * is blocked or sent anywhere. It will miss some details and flag a few
 * harmless ones, so the reminder is worded as advice, not an error.
 */

const PATTERNS: RegExp[] = [
  /* Email address: word characters either side of the @, so code such as
     "$@14" in pasted page source does not count */
  /\b[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}\b/i,
  /* Sri Lankan NIC: old (9 digits and V or X) and new (12 digits) */
  /\b\d{9}[vx]\b/i,
  /\b(?:19|20)\d{10}\b/,
  /* Sri Lankan mobile numbers, with or without +94 */
  /(?:\+94|\b0)\s?7\d[\s-]?\d{3}[\s-]?\d{4}\b/,
  /* Passport number: one letter and seven digits */
  /\b[a-z]\d{7}\b/i,
  /* Card or account numbers: 13 to 19 digits, spaces or dashes allowed */
  /\b(?:\d[ -]?){12,18}\d\b/,
  /* A credential and its value */
  /(?<=\b(?:password|passcode)\b\s*(?:is\s+|:\s*|=\s*))[^\s:=]\S{2,}/i,
  /(?<=\b(?:pin|otp|cvv|cvc)\b\s*(?:is\s+|:\s*|=\s*)?)\d{3,8}\b/i,
  /(?:මුරපදය|රහස් අංකය)/,
  /(?:கடவுச்சொல்|மறைச்சொல்)/,
  /* Someone giving a name */
  /(?<=\bmy (?:full )?name is\s+)\p{L}{2,}(?:\s+\p{Lu}\p{L}+)?/iu,
  /* "Name: Kamal", written as prose; not "transition-name:gic" in code */
  /(?<=(?:^|\s)name\s*:\s+)\p{L}{2,}(?:\s+\p{Lu}\p{L}+)?/iu,
  /(?<=මගේ\s+නම\s+)\S+/u,
  /(?<=என்\s+பெயர்\s+)\S+/u,
]

export function looksPersonal(text: string): boolean {
  return PATTERNS.some((pattern) => pattern.test(text))
}

/** Where the personal details sit in the text, for underlining them. */
export function findPersonal(text: string): [number, number][] {
  const found: [number, number][] = []
  for (const pattern of PATTERNS) {
    const global = new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : pattern.flags + "g")
    for (const match of text.matchAll(global)) {
      if (match.index === undefined || !match[0]) continue
      found.push([match.index, match.index + match[0].length])
    }
  }
  /* Sort and merge overlaps, so each character is underlined once. */
  found.sort((a, b) => a[0] - b[0])
  const merged: [number, number][] = []
  for (const range of found) {
    const last = merged[merged.length - 1]
    if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1])
    else merged.push([range[0], range[1]])
  }
  return merged
}
