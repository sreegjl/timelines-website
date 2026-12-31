// The hero's fake timeline, laid out in canvas pixels so arrows can be routed like the app's.
// The canvas is drawn at full size and scaled down to fit the demo window.

const FIRST_YEAR = 790
const LAST_YEAR = 130
const X0 = 70
const PX_PER_YEAR = 1.9
// extra room on the right so nothing hides under the zoom controls
const CANVAS_W = Math.round(X0 + (FIRST_YEAR - LAST_YEAR) * PX_PER_YEAR + 110)
const CARD_W = 150
const CARD_H = 34
const LANE = CARD_H + 14
const CARD_GAP = 16
const STEM_CLEARANCE = 10
const xOf = (year) => X0 + (FIRST_YEAR - year) * PX_PER_YEAR

const groups = [
  { id: 'athens', title: 'Athens & the Delian League', color: '#7898b7' },
  { id: 'peloponnese', title: 'Sparta & the Peloponnese', color: '#c98f6a' },
  { id: 'macedon', title: 'Macedon & the Successors', color: '#8aa37a', below: true },
]

const spans = [
  { id: 'athens', group: 'athens', title: 'Athens', start: 1068, end: 146, color: '#7898b7' },
  { id: 'corinth', group: 'peloponnese', title: 'Corinth', start: 900, end: 146, color: '#d28f51' },
  { id: 'megara', group: 'peloponnese', title: 'Megara', start: 745, end: 146, color: '#8f7ea5', branchFrom: 'corinth' },
  { id: 'sparta', group: 'peloponnese', title: 'Sparta', start: 900, end: 146, size: 'thick', color: '#ac6969' },
  { id: 'macedon', group: 'macedon', title: 'Macedon', start: 808, end: 168, size: 'thick', color: '#6d7d97' },
  { id: 'seleucid', group: 'macedon', title: 'Seleucid Empire', start: 312, end: 63, color: '#b98a4e', branchFrom: 'macedon' },
  { id: 'ptolemaic', group: 'macedon', title: 'Ptolemaic Kingdom', start: 305, end: 30, color: '#5e9a8e', branchFrom: 'macedon' },
]

// events in the same group need to be roughly 35 years apart, or one stem ends up behind another card
// `lane` pins a card to a row (0 is nearest its spans), e.g. to keep an arrow off another card
const events = [
  { id: 'solon', title: "Solon's Reforms", year: 594, group: 'athens', parent: 'athens' },
  { id: 'peisistratos', title: 'Rule of Peisistratos', year: 546, group: 'athens', parent: 'athens' },
  { id: 'marathon', title: 'Battle of Marathon', year: 490, group: 'athens', parent: 'athens', selected: true },
  { id: 'parthenon', title: 'Parthenon Begun', year: 447, group: 'athens', parent: 'athens' },
  { id: 'socrates', title: 'Trial of Socrates', year: 399, group: 'athens', parent: 'athens' },
  { id: 'lamian', title: 'Lamian War', year: 322, group: 'athens', parent: 'athens' },
  { id: 'olympics', title: 'First Olympic Games', year: 776, group: 'peloponnese' },
  { id: 'lycurgus', title: "Lycurgus' Reforms", year: 700, group: 'peloponnese', parent: 'sparta' },
  { id: 'thermopylae', title: 'Battle of Thermopylae', year: 480, group: 'peloponnese', parent: 'sparta', lane: 1 },
  { id: 'peloponnesian', title: 'Peloponnesian War', year: 431, group: 'peloponnese', parent: 'sparta' },
  { id: 'leuctra', title: 'Battle of Leuctra', year: 371, group: 'peloponnese', parent: 'sparta' },
  { id: 'achaeanFounded', title: 'Achaean League Formed', year: 280, group: 'peloponnese' },
  { id: 'sellasia', title: 'Battle of Sellasia', year: 222, group: 'peloponnese', parent: 'sparta' },
  { id: 'corinthFalls', title: 'Fall of Corinth', year: 146, group: 'peloponnese', parent: 'corinth' },
  { id: 'argeads', title: 'Argead Dynasty Founded', year: 700, group: 'macedon', parent: 'macedon' },
  { id: 'amyntas', title: 'Amyntas I Rules', year: 547, group: 'macedon', parent: 'macedon' },
  { id: 'persia', title: 'Persian Vassalage', year: 512, group: 'macedon', parent: 'macedon' },
  { id: 'perdiccas', title: 'Perdiccas II Rules', year: 454, group: 'macedon', parent: 'macedon' },
  { id: 'pella', title: 'Capital Moved to Pella', year: 400, group: 'macedon', parent: 'macedon' },
  { id: 'philip', title: 'Philip II Becomes King', year: 359, group: 'macedon', parent: 'macedon' },
  { id: 'alexanderDies', title: 'Death of Alexander', year: 323, group: 'macedon', parent: 'macedon', lane: 1 },
  { id: 'lighthouse', title: 'Lighthouse of Alexandria', year: 280, group: 'macedon', parent: 'ptolemaic', lane: 2 },
  { id: 'raphia', title: 'Battle of Raphia', year: 217, group: 'macedon', parent: 'seleucid' },
  { id: 'pydna', title: 'Battle of Pydna', year: 168, group: 'macedon', parent: 'macedon' },
]

const connections = [
  ['solon', 'peisistratos'], ['marathon', 'thermopylae'],
  ['philip', 'alexanderDies'], ['achaeanFounded', 'corinthFalls'], ['pydna', 'corinthFalls'],
]

const eras = [
  { title: 'Archaic', start: 800, end: 480, color: '#a86d4f' },
  { title: 'Classical', start: 480, end: 323, color: '#8a7a4c' },
  { title: 'Hellenistic', start: 323, end: 100, color: '#8f7a4c' },
]

const SPAN_H = { normal: 20, thick: 26 }
const MUTED = '#a39280'

// Like the app: each card takes the row nearest its spans where it doesn't overlap another card,
// its stem doesn't pass behind a nearer card, and it doesn't cover the stem of a farther one.
function assignLanes(cards) {
  const placed = cards.filter((c) => c.lane !== undefined)
  for (const c of cards.filter((c) => c.lane === undefined).sort((a, b) => a.x - b.x)) {
    const right = c.left + c.w
    const overlaps = (p) => c.left < p.left + p.w + CARD_GAP && p.left < right + CARD_GAP
    const blocks = (p, lane) => {
      if (p.lane === lane) return overlaps(p)
      if (p.lane < lane) return c.x > p.left - STEM_CLEARANCE && c.x < p.left + p.w + STEM_CLEARANCE
      return p.x > c.left - STEM_CLEARANCE && p.x < right + STEM_CLEARANCE
    }
    const free = (lane, strict) => !placed.some((p) => strict ? blocks(p, lane) : p.lane === lane && overlaps(p))
    // events too close together can't avoid each other's stems, so fall back to just not overlapping
    let lane = 0
    while (lane < 5 && !free(lane, true)) lane++
    if (lane === 5) for (lane = 0; !free(lane, false); lane++);
    placed.push({ ...c, lane })
  }
  return placed
}

const GROUP_GAP = 12
const LABEL_H = 30
const AXIS_AREA = 40

const spanById = {}
const boxes = {}
const groupBoxes = []
let AXIS_Y = 0
let y = GROUP_GAP

for (const g of groups) {
  const cards = assignLanes(events.filter((e) => e.group === g.id).map((e) => {
    const w = CARD_W
    const x = xOf(e.year)
    const color = e.parent ? spans.find((s) => s.id === e.parent).color : MUTED
    return { ...e, w, h: CARD_H, x, left: x - w / 2, color, below: !!g.below }
  }))
  const lanes = Math.max(...cards.map((c) => c.lane)) + 1
  const groupSpans = spans.filter((s) => s.group === g.id)
  const top = y
  if (g.below) {
    y += LABEL_H
  } else {
    y += LABEL_H + lanes * LANE + 8
  }
  const spansTop = y
  for (const s of groupSpans) {
    const h = SPAN_H[s.size || 'normal']
    spanById[s.id] = { ...s, y, h }
    y += h + 4
  }
  const spansBottom = y
  if (g.below) y += 18 + lanes * LANE
  y += 10
  for (const c of cards) {
    const row = g.below ? c.lane : lanes - 1 - c.lane
    const rowsTop = g.below ? spansBottom + 18 : top + LABEL_H
    boxes[c.id] = { ...c, top: rowsTop + row * LANE }
  }
  groupBoxes.push({ ...g, top, bottom: y, spansTop })
  y += GROUP_GAP
  if (groups[groups.indexOf(g) + 1]?.below && !g.below) {
    AXIS_Y = y
    y += AXIS_AREA
  }
}

// eras sit below every group, like the app's
const ERA_Y = y - 6
const CANVAS_H = ERA_Y + 40

const spanBox = (s) => {
  const left = Math.max(-20, xOf(s.start))
  const right = Math.min(CANVAS_W + 20, xOf(s.end))
  return { left, width: right - left }
}

// Dashed route from one card to another, like the app's: side to side when apart, a hook out of the
// source's right side into the target's top or bottom when they overlap, straight runs and 45° turns.
function route(a, b) {
  const aRight = a.left + a.w
  const aMid = a.top + a.h / 2
  const bMid = b.top + b.h / 2
  if (b.left - aRight >= 24) {
    const sx = aRight, sy = aMid, tx = b.left, ty = bMid
    const dy = ty - sy
    if (Math.abs(dy) < 1) return [[sx, sy], [tx, ty]]
    const x2 = tx - 12
    const d = Math.min(Math.abs(dy), x2 - sx - 6)
    const sign = Math.sign(dy)
    return [[sx, sy], [x2 - d, sy], [x2, sy + sign * d], [x2, ty], [tx, ty]]
  }
  const ex = Math.max(aRight + 8, b.left + 12)
  const ty = b.top > a.top ? b.top : b.top + b.h
  return [[aRight, aMid], [ex, aMid], [ex, ty]]
}

const HEAD = 7

function Arrow({ from, to }) {
  const a = boxes[from]
  const b = boxes[to]
  const pts = route(a, b)
  const [px, py] = pts[pts.length - 2]
  const [tx, ty] = pts[pts.length - 1]
  const len = Math.hypot(tx - px, ty - py)
  const ux = (tx - px) / len
  const uy = (ty - py) / len
  const tipX = tx - ux
  const tipY = ty - uy
  const line = [...pts.slice(0, -1), [tipX - ux * HEAD, tipY - uy * HEAD]]
  const angle = (Math.atan2(uy, ux) * 180) / Math.PI
  return (
    <g style={{ color: a.color }}>
      <path className="hero-canvas-connection" d={'M ' + line.map((p) => p.join(' ')).join(' L ')} />
      <circle className="hero-canvas-connection-end" cx={pts[0][0]} cy={pts[0][1]} r="3" />
      <path className="hero-canvas-connection-end" d={`M 0 0 L ${-HEAD} -4 L ${-HEAD} 4 Z`} transform={`translate(${tipX} ${tipY}) rotate(${angle})`} />
    </g>
  )
}

function Stem({ box }) {
  const parent = box.parent && spanById[box.parent]
  const y1 = box.below ? box.top : box.top + box.h
  const y2 = parent ? (box.below ? parent.y + parent.h : parent.y) : AXIS_Y
  return (
    <g style={{ color: box.color }}>
      <line className="hero-canvas-stem" x1={box.x} y1={y1} x2={box.x} y2={y2} />
      <circle className="hero-canvas-stem-end" cx={box.x} cy={y2} r="3" />
    </g>
  )
}

const yearLabel = (y) => `${y} BCE`

export function HeroCanvas() {
  const ticks = []
  for (let y = 750; y >= 150; y -= 50) ticks.push(y)
  return (
    <div className="hero-canvas" style={{ width: CANVAS_W, height: CANVAS_H }}>
      {ticks.map((y) => (
        <div key={y} className={`hero-canvas-grid${y % 100 ? ' minor' : ''}`} style={{ left: xOf(y) }} />
      ))}

      {groupBoxes.map((g) => (
        <div key={g.id} className="hero-canvas-group" style={{ '--group-color': g.color, top: g.top, height: g.bottom - g.top }}>
          <span className="hero-canvas-group-label">{g.title}</span>
        </div>
      ))}

      <svg className="hero-canvas-lines" width={CANVAS_W} height={CANVAS_H} aria-hidden="true">
        {Object.values(boxes).map((b) => <Stem key={b.id} box={b} />)}
      </svg>
      {/* later branches pass under earlier ones */}
      {Object.values(spanById).filter((s) => s.branchFrom).reverse().map((s) => {
        const parent = spanById[s.branchFrom]
        const top = parent.y + parent.h - 4
        return (
          <div key={`branch-${s.id}`} className="hero-canvas-branch"
            style={{ left: xOf(s.start) - 20, top, height: s.y + s.h - top, background: s.color }} />
        )
      })}
      {Object.values(spanById).map((s) => {
        const { left, width } = spanBox(s)
        return (
          <div key={s.id} className={`hero-canvas-span ${s.size || 'normal'}`}
            style={{ '--left': `${left}px`, left, width, top: s.y, height: s.h, background: s.color, paddingLeft: Math.max(8, 8 - left) }}>
            <span className="span-title">{s.title}</span>
            <span className="span-years">{s.start} – {s.end} BCE</span>
          </div>
        )
      })}


      <div className="hero-canvas-axis" style={{ top: AXIS_Y }} />
      {ticks.filter((y) => y % 100 === 0).map((y) => (
        <span key={y} className="hero-canvas-tick" style={{ left: xOf(y), top: AXIS_Y }}>{yearLabel(y)}</span>
      ))}
      {eras.map((e) => {
        const left = xOf(Math.min(e.start, FIRST_YEAR))
        return (
          <div key={e.title} className="hero-canvas-era"
            style={{ left, width: xOf(Math.max(e.end, LAST_YEAR)) - left, top: ERA_Y, '--era-color': e.color }}>
            {e.title}
          </div>
        )
      })}

      <svg className="hero-canvas-lines hero-canvas-arrows" width={CANVAS_W} height={CANVAS_H} aria-hidden="true">
        {connections.map(([from, to]) => <Arrow key={`${from}-${to}`} from={from} to={to} />)}
      </svg>
      {Object.values(boxes).map((b) => (
        <div key={b.id} className={`hero-canvas-card${b.selected ? ' selected' : ''}`}
          style={{ left: b.left, top: b.top, width: b.w, height: b.h, borderColor: b.color }}>
          <div className="event-title">{b.title}</div>
          <div className="event-date"><span className="event-year">{yearLabel(b.year)}</span></div>
        </div>
      ))}

    </div>
  )
}

// The sidebar lists the same elements by era, the way the app's Timeline tab does
const eraOf = (year) => eras.find((e) => year <= e.start && year > e.end) ?? eras[0]

const ERA_RANGE = [800, 100]

export function HeroSidebarList({ activeId = 'marathon' }) {
  const items = [
    ...spans.map((s) => ({ id: s.id, title: s.title, start: s.start, label: `${s.start}–${s.end} BCE`, color: s.color, span: true })),
    ...events.map((e) => ({ id: e.id, title: e.title, start: e.year, label: yearLabel(e.year), color: boxes[e.id].color })),
  ].sort((a, b) => b.start - a.start)
  const [first, last] = ERA_RANGE
  return eras.map((era) => {
    const inEra = items.filter((i) => eraOf(i.start) === era)
    return (
      <div key={era.title} className="hs-era-group">
        <div className="hs-era-header">
          <svg className="hs-caret" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          <span className="hs-era-name" style={{ color: era.color }}>{era.title.toUpperCase()}</span>
          <span className="hs-era-count">{inEra.length}</span>
        </div>
        <div className="hs-era-bar-track">
          <div className="hs-era-bar" style={{ left: `${((first - era.start) / (first - last)) * 100}%`, width: `${((era.start - era.end) / (first - last)) * 100}%`, background: era.color }} />
        </div>
        <div className="hs-era-items">
          {inEra.map((i) => (
            <div key={i.id} className={`hs-row${i.id === activeId ? ' is-selected' : ''}`}>
              <span className="hs-glyph" style={{ color: i.id === activeId ? undefined : i.color }}>
                {i.span ? <span className="hs-glyph-span" /> : '●'}
              </span>
              <span className="hs-name">{i.title}</span>
              <span className="hs-date">{i.label}</span>
            </div>
          ))}
        </div>
      </div>
    )
  })
}
