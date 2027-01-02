import { useState } from 'react'

// Sizes are in canvas units, scaled by --u like the groups demo
const PX_PER_YEAR = 1.9
const OFF_LEFT = -20
const OFF_RIGHT = 540
const CARD_W = 112
const CARD_TOP = 14
const CARD_H = 30
const SPAN_TOP = 62
const SPAN_H = 21
const AXIS_Y = 98
// left of center, so both cards still fit when a phone crops the right side
const xOf = (year) => 240 + year * PX_PER_YEAR
const u = (n) => `calc(var(--u) * ${n})`

const labels = {
  'No label': (year) => `${year}`,
  'BCE / CE': (year) => (year < 0 ? `${-year} BCE` : `${year} CE`),
  'BC / AD': (year) => (year < 0 ? `${-year} BC` : `AD ${year}`),
}

const spans = [
  { title: 'Roman Republic', start: -509, end: -27, left: OFF_LEFT, right: xOf(-27), color: '#b06a66' },
  { title: 'Roman Empire', start: -27, end: 476, left: xOf(-27), right: OFF_RIGHT, color: '#8f7ea5' },
]
const events = [
  { title: 'Death of Caesar', year: -44, color: '#b06a66' },
  { title: 'Pont du Gard Built', year: 50, color: '#8f7ea5', estimated: true },
]
const years = [-75, -25, 25, 75, 125]

export default function DatesDemo() {
  const [active, setActive] = useState('BCE / CE')
  const [approximate, setApproximate] = useState(true)
  const label = labels[active]

  return (
    <div className="live-demo">
      <div className="demo-tabs" role="group" aria-label="Era labels">
        {Object.keys(labels).map((name) => (
          <button key={name} type="button" className={active === name ? 'is-active' : ''}
            aria-pressed={active === name} onClick={() => setActive(name)}>{name}</button>
        ))}
        <button type="button" className={`dates-approx${approximate ? ' is-active' : ''}`}
          aria-pressed={approximate} onClick={() => setApproximate(!approximate)}>≈ Approx.</button>
      </div>
      <div className="dates-canvas">
        {years.map((y) => <div key={y} className="groups-grid" style={{ left: u(xOf(y)) }} />)}
        {events.map((e) => (
          <div key={e.title} className="groups-stem"
            style={{ color: e.color, left: u(xOf(e.year)), top: u(CARD_TOP + CARD_H), height: u(SPAN_TOP - CARD_TOP - CARD_H) }} />
        ))}
        {spans.map((s) => (
          <div key={s.title} className="groups-span dates-span"
            style={{ background: s.color, left: u(s.left), width: u(s.right - s.left), top: u(SPAN_TOP), height: u(SPAN_H), lineHeight: u(SPAN_H), paddingLeft: u(8 + Math.max(0, -s.left)) }}>
            {s.title} <span>{label(s.start)} – {label(s.end)}</span>
          </div>
        ))}
        {events.map((e) => (
          <div key={e.title} className="groups-card" style={{ borderColor: e.color, left: u(xOf(e.year) - CARD_W / 2), width: u(CARD_W), top: u(CARD_TOP) }}>
            <span className="groups-card-title">{e.title}</span>
            <span className="groups-card-date">{e.estimated && approximate && 'c. '}{label(e.year)}</span>
          </div>
        ))}
        <div className="groups-axis" style={{ top: u(AXIS_Y) }} />
        {years.map((y) => <span key={y} className="groups-tick" style={{ left: u(xOf(y)), top: u(AXIS_Y) }}>{label(y)}</span>)}
      </div>
    </div>
  )
}
