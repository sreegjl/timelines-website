import { pages, slugLabel } from './wikiPages'

const MAX_RESULTS = 12
const SNIPPET_LENGTH = 110

const entries = pages.flatMap(({ slug, sections }) =>
  sections.map(({ id, heading, text }) => ({ slug, id, page: slugLabel(slug), heading, text }))
)

// Drops common endings so "collapse" also finds "collapsing" and "collapsed"
const stem = (word) => (/^[a-z]{5,}$/.test(word) ? word.replace(/(?:ing|ed|es|s|e)$/, '') : word)

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Words match from their start, so "era" doesn't find "several"
const wordPattern = (word) => (/^[a-z0-9]/.test(word) ? '\\b' : '') + escape(stem(word))

const toWords = (query) => query.toLowerCase().split(/\s+/).filter(Boolean)

function snippetAt(text, index) {
  if (text.length <= SNIPPET_LENGTH) return text
  let start = Math.max(0, Math.min(index - 30, text.length - SNIPPET_LENGTH))
  if (start > 0) start = text.indexOf(' ', start) + 1
  let end = Math.min(text.length, start + SNIPPET_LENGTH)
  if (end < text.length) end = Math.max(text.lastIndexOf(' ', end), index + 1)
  return (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '')
}

export function searchWiki(query) {
  const words = toWords(query)
  if (!words.length) return []
  const patterns = words.map((word) => new RegExp(wordPattern(word), 'i'))
  const countIn = (text, { source }) => text.match(new RegExp(source, 'gi'))?.length ?? 0
  const phrase = new RegExp(words.map(wordPattern).join('[a-z]*\\s+'), 'i')

  const results = []
  for (const entry of entries) {
    const title = entry.heading || entry.page
    let score = 0
    for (const pattern of patterns) {
      const inTitle = pattern.test(title)
      const inPage = pattern.test(entry.page)
      const mentions = countIn(entry.text, pattern)
      if (!inTitle && !inPage && !mentions) { score = 0; break }
      score += (inTitle ? 10 : 0) + (inPage ? 3 : 0) + Math.min(mentions, 4)
    }
    // A page name alone would list every section of that page
    if (!score || !patterns.some((p) => p.test(title) || p.test(entry.text))) continue
    if (phrase.test(title)) score += 15
    if (title.toLowerCase() === words.join(' ')) score += 10
    if (!entry.heading && phrase.test(entry.page)) score += 10

    const phraseMatch = phrase.exec(entry.text)
    if (phraseMatch) score += 5
    const index = phraseMatch?.index ?? Math.min(...patterns.map((p) => p.exec(entry.text)?.index ?? Infinity))
    results.push({ ...entry, title, score, snippet: snippetAt(entry.text, Number.isFinite(index) ? index : 0) })
  }
  return results.sort((a, b) => b.score - a.score).slice(0, MAX_RESULTS)
}

// Splits text into plain and matching pieces: odd positions are matches
export function splitMatches(text, query) {
  const words = toWords(query)
  if (!words.length) return [text]
  return text.split(new RegExp(`((?:${words.map(wordPattern).join('|')})[a-z]*)`, 'gi'))
}
