import { useState } from 'react'

// A small working copy of the app's groups. Sizes are in canvas units, which
// App.css turns into real lengths with --u so the whole canvas scales with its frame.
const CANVAS_W = 520
const FIRST_YEAR = 503
const PX_PER_YEAR = 6
const CARD_W = 108
const CARD_H = 30
const LANE = CARD_H + 10
const LABEL_H = 22
const SPAN_H = 17
const BAR_H = 18
const GAP = 8
const AXIS_AREA = 30
const xOf = (year) => 10 + (FIRST_YEAR - year) * PX_PER_YEAR
const u = (n) => `calc(var(--u) * ${n})`

// groups and spans that reach past an edge carry on outside the frame
const OFF_LEFT = -20
const OFF_RIGHT = CANVAS_W + 20

const groups = {
  greece: { title: 'Greece', color: '#c2a05c', left: OFF_LEFT, right: OFF_RIGHT, children: ['athens', 'sparta'] },
  athens: { title: 'Athens', color: '#6f93b8', left: 24, right: OFF_RIGHT, parent: 'greece' },
  sparta: { title: 'Sparta', color: '#b06a66', left: 84, right: 506, parent: 'greece' },
  persia: { title: 'Persia', color: '#7f9a70', left: OFF_LEFT, right: 484 },
}

const spans = [
  { id: 'delian', group: 'athens', title: 'Delian League', years: '478 – 404 BCE', left: xOf(478), right: OFF_RIGHT, color: '#6f93b8' },
  { id: 'archidamus', group: 'sparta', title: 'Archidamus II', years: '469 – 427 BCE', left: xOf(469), right: xOf(427), color: '#b06a66' },
  { id: 'darius', group: 'persia', title: 'Darius I', years: '522 – 486 BCE', left: OFF_LEFT, right: xOf(486), color: '#6d8a5e' },
  { id: 'xerxes', group: 'persia', title: 'Xerxes I', years: '486 – 465 BCE', left: xOf(486), right: xOf(465), color: '#8aa57b' },
  { id: 'artaxerxes', group: 'persia', title: 'Artaxerxes I', years: '465 – 424 BCE', left: xOf(465), right: xOf(424), color: '#6d8a5e' },
]

const tagColors = { war: '#a35f5f', culture: '#6d8a5e' }

const events = [
  { id: 'marathon', group: 'athens', title: 'Battle of Marathon', year: 490, tag: 'war' },
  { id: 'parthenon', group: 'athens', title: 'Parthenon Begun', year: 447, tag: 'culture', span: 'delian' },
  { id: 'thermopylae', group: 'sparta', title: 'Battle of Thermopylae', year: 480, tag: 'war' },
  { id: 'tanagra', group: 'sparta', title: 'Battle of Tanagra', year: 457, tag: 'war', span: 'archidamus' },
  { id: 'attica', group: 'sparta', title: 'Attica Invaded', year: 431, tag: 'war', span: 'archidamus' },
]

const countIn = (id) =>
  [...spans, ...events].filter((el) => el.group === id).length +
  (groups[id].children ?? []).reduce((sum, child) => sum + countIn(child), 0)

function layOut(collapsed) {
  const boxes = []
  const spanBoxes = []
  const cards = []

  const place = (id, top) => {
    const g = groups[id]
    const box = { ...g, id, top, isCollapsed: collapsed.has(id) }
    boxes.push(box)
    if (box.isCollapsed) {
      box.height = BAR_H
      return top + BAR_H
    }
    let y = top + LABEL_H
    if (g.children) {
      g.children.forEach((child) => { y = place(child, y) + GAP })
    } else {
      const groupEvents = events.filter((e) => e.group === id)
      const cardTop = y
      const spanTop = y + (groupEvents.length > 0 ? LANE : 0)
      const bottom = spanTop + SPAN_H + GAP
      spans.filter((s) => s.group === id).forEach((s) => spanBoxes.push({ ...s, top: spanTop }))
      groupEvents.forEach((e) => {
        const stemTop = cardTop + CARD_H
        const stemBottom = e.span ? spanTop : bottom - 3
        cards.push({ ...e, color: g.color, top: cardTop, x: xOf(e.year), stemTop, stemHeight: stemBottom - stemTop })
      })
      y = bottom
    }
    box.height = y - top
    return y
  }

  const axisY = place('greece', 0) + GAP
  const height = place('persia', axisY + AXIS_AREA)
  return { boxes, spanBoxes, cards, axisY, height }
}

const years = [500, 480, 460, 440]

function GroupsDemo() {
  const [collapsed, setCollapsed] = useState(() => new Set(['persia']))
  const { boxes, spanBoxes, cards, axisY, height } = layOut(collapsed)

  const toggleGroup = (id) => {
    const next = new Set(collapsed)
    if (!next.delete(id)) next.add(id)
    setCollapsed(next)
  }

  return (
    <div className="live-demo">
      <div className="groups-canvas">
        {years.map((y) => <div key={y} className="groups-grid" style={{ left: u(xOf(y)) }} />)}
        <div className="groups-content" style={{ top: `calc(50% - var(--u) * ${height / 2})` }}>
          {boxes.map((g) => (
            <div key={g.id} className={`groups-box${g.isCollapsed ? ' is-collapsed' : ''}`}
              style={{ '--group-color': g.color, left: u(g.left), width: u(g.right - g.left), top: u(g.top), height: u(g.height) }}>
              <button type="button" className="groups-label" style={{ left: u(Math.max(0, -g.left - 2)) }}
                aria-expanded={!g.isCollapsed} onClick={() => toggleGroup(g.id)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                {g.title}
                {g.isCollapsed && <span className="groups-count">{countIn(g.id)}</span>}
              </button>
            </div>
          ))}

          <div className="groups-axis" style={{ top: u(axisY) }} />
          {years.map((y) => <span key={y} className="groups-tick" style={{ left: u(xOf(y)), top: u(axisY) }}>{y} BCE</span>)}

          {cards.map((c) => (
            <div key={c.id} className="groups-stem" style={{ color: c.color, left: u(c.x), top: u(c.stemTop), height: u(c.stemHeight) }} />
          ))}
          {spanBoxes.map((s) => (
            <div key={s.id} className="groups-span"
              style={{ background: s.color, left: u(s.left), width: u(s.right - s.left), top: u(s.top), paddingLeft: u(6 + Math.max(0, -s.left)) }}>
              {s.title} <span>{s.years}</span>
            </div>
          ))}
          {cards.map((c) => (
            <div key={c.id} className="groups-card" style={{ borderColor: c.color, left: u(c.x - CARD_W / 2), top: u(c.top) }}>
              <span className="groups-card-title">{c.title}</span>
              <span className="groups-card-date">{c.year} BCE <span className="groups-tag" style={{ background: tagColors[c.tag] }}>{c.tag}</span></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default GroupsDemo
