// Byzantium after the Fourth Crusade, which has all three span relationships. Sizes are in canvas
// units, scaled by --u like the groups demo.
const FIRST_YEAR = 1160
const PX_PER_YEAR = 2.6
const OFF_LEFT = -20
const OFF_RIGHT = 540
const LANE = 26
const TOP = 22
const SPAN_H = 21
// like the app, a bend is as wide as its span is tall
const BEND = SPAN_H + 1
const xOf = (year) => (year - FIRST_YEAR) * PX_PER_YEAR
const u = (n) => `calc(var(--u) * ${n})`

// the main line is one colour in two shades, and each branch has its own
const spans = [
  { id: 'trebizond', title: 'Empire of Trebizond', years: '1204 – 1461', left: xOf(1204), right: OFF_RIGHT, lane: 0, color: '#7f9a70', branches: true },
  { id: 'latin', title: 'Latin Empire', years: '1204 – 1261', left: xOf(1204), right: xOf(1261), lane: 2, color: '#bd7a5e', branches: true, merges: true },
  { id: 'byzantine', title: 'Byzantine Empire', left: OFF_LEFT, right: xOf(1204), lane: 1, color: '#5f82a6' },
  { id: 'nicaea', title: 'Empire of Nicaea', years: '1204 – 1261', left: xOf(1204), right: xOf(1261), lane: 1, color: '#7b9cbd' },
  { id: 'restored', title: 'Restored Empire', years: '1261 – 1453', left: xOf(1261), right: OFF_RIGHT, lane: 1, color: '#5f82a6' },
]

const years = [1200, 1240, 1280, 1320]
const axisY = TOP + LANE * 3 + 12

export default function SpansCanvas({ lit }) {
  return (
    <div className="spans-canvas">
      {years.map((y) => <div key={y} className="groups-grid" style={{ left: u(xOf(y)) }} />)}
      {spans.map((s) => {
        const left = s.left - (s.branches ? BEND : 0)
        const right = s.right + (s.merges ? BEND : 0)
        // runs from behind the span to just under the middle one, so no seam shows at either end
        const bend = { top: u(s.lane === 0 ? SPAN_H / 2 : SPAN_H - LANE - 1), height: u(LANE - SPAN_H / 2 + 1), width: u(BEND) }
        const turns = `${s.lane === 0 ? ' is-above' : ''}${s.branches ? ' turns-start' : ''}${s.merges ? ' turns-end' : ''}`
        return (
          <div key={s.id} className={`spans-item${lit && !lit.includes(s.id) ? ' is-dim' : ''}`}
            style={{ '--span-color': s.color, left: u(left), width: u(right - left), top: u(TOP + s.lane * LANE), zIndex: s.lane === 1 ? 1 : 0 }}>
            {s.branches && <span className="spans-bend" style={{ ...bend, left: 0 }} />}
            {s.merges && <span className="spans-bend" style={{ ...bend, right: 0 }} />}
            <span className={`groups-span spans-bar${turns}`} style={{ left: 0, right: 0, paddingLeft: u(8 + (s.branches ? BEND : Math.max(0, -left))) }}>
              {s.title} {s.years && <span>{s.years}</span>}
            </span>
          </div>
        )
      })}
      <div className="groups-axis" style={{ top: u(axisY) }} />
      {years.map((y) => <span key={y} className="groups-tick" style={{ left: u(xOf(y)), top: u(axisY) }}>{y}</span>)}
    </div>
  )
}
