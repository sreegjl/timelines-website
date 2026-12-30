export const headingId = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

export const slugLabel = (slug) => slug.replace(/-/g, ' ')

export const wikiPath = (slug, id) =>
  (slug === 'Home' ? '/wiki' : `/wiki/${slug}`) + (id ? `#${id}` : '')

const plainText = (markdown) =>
  markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, slug, alias) => alias ?? slugLabel(slug))
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^\s*\|?[\s:|-]+\|\s*$/gm, '')
    .replace(/^\s*(?:[-*+]|\d+\.|>)\s+/gm, '')
    .replace(/\*\*|[`|]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/ ([.,;:)])/g, '$1')
    .trim()

// One entry per h2 or h3, plus one for the text above the first heading. Headings inside fenced
// code blocks are left as text.
function parseSections(markdown) {
  const sections = [{ level: 1, id: '', heading: '', lines: [] }]
  let inFence = false
  for (const line of markdown.split('\n')) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence
      continue
    }
    const match = inFence ? null : /^(#{1,3})\s+(.+?)\s*$/.exec(line)
    if (!match) {
      sections[sections.length - 1].lines.push(line)
    } else if (match[1].length > 1) {
      const heading = plainText(match[2])
      sections.push({ level: match[1].length, id: headingId(heading), heading, lines: [] })
    }
  }
  return sections.map(({ lines, ...section }) => ({ ...section, text: plainText(lines.join('\n')) }))
}

export const pages = Object.entries(
  import.meta.glob('./wiki/*.md', { eager: true, query: '?raw', import: 'default' })
).map(([path, content]) => {
  const slug = path.split('/').pop().replace(/\.md$/, '')
  const sections = parseSections(content)
  const headings = sections.filter((s) => s.level === 2).map((s) => ({ id: s.id, text: s.heading }))
  return { slug, content, sections, headings }
})
