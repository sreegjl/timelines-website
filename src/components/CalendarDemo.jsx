import { useState } from 'react'

// A cut-down copy of the app's calendar (CalendarView.jsx), showing 1969. On its own it's a still of
// three weeks in July; with switchable the month, year, and arrows all work.

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const YEAR = 1969
const JULY = 7
const DAY = 86400000
const BAR_HEIGHT = 15
const DAY_HEADER = 19

const APOLLO = '#5f7fa3'
const SOVIET = '#ac6969'
const ERA = '#F4D05A'

const dayNumber = (month, day) => Date.UTC(YEAR, month - 1, day) / DAY
const mondayOf = (n) => n - ((new Date(n * DAY).getUTCDay() + 6) % 7)

// multi-day elements become bars, single days become chips, like the app
const bars = [
  { title: 'Space Race', color: ERA, era: true, from: dayNumber(-11, 1), to: dayNumber(24, 1) },
  { title: 'Apollo 9', color: APOLLO, from: dayNumber(3, 3), to: dayNumber(3, 13) },
  { title: 'Apollo 10', color: APOLLO, from: dayNumber(5, 18), to: dayNumber(5, 26) },
  { title: 'Apollo 11', color: APOLLO, from: dayNumber(7, 16), to: dayNumber(7, 24) },
  { title: 'Apollo 12', color: APOLLO, from: dayNumber(11, 14), to: dayNumber(11, 24) },
]
const chips = {
  [dayNumber(1, 16)]: [{ title: 'Soyuz Docking', color: SOVIET }],
  [dayNumber(7, 13)]: [{ title: 'Luna 15 Launch', color: SOVIET }],
  [dayNumber(7, 16)]: [{ title: 'Liftoff', color: APOLLO }],
  [dayNumber(7, 20)]: [{ title: 'Moon Landing', color: APOLLO, selected: true }],
  [dayNumber(7, 21)]: [{ title: 'Luna 15 Crashes', color: SOVIET }],
  [dayNumber(7, 24)]: [{ title: 'Splashdown', color: APOLLO }],
  [dayNumber(11, 19)]: [{ title: 'Second Landing', color: APOLLO }],
}

const readableText = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  return r * 0.299 + g * 0.587 + b * 0.114 > 160 ? '#3A2E22' : '#fff'
}

const daysFrom = (start, count) => Array.from({ length: count }, (_, i) => {
  const date = new Date((start + i) * DAY)
  return { n: start + i, day: date.getUTCDate(), month: date.getUTCMonth() + 1 }
})

function weeksBetween(first, last) {
  const weeks = []
  for (let start = mondayOf(first); start <= last; start += 7) {
    const end = start + 6
    const weekBars = bars
      .filter((b) => b.from <= end && b.to >= start)
      .map((b, lane) => ({ ...b, lane, start: Math.max(b.from, start) - start, end: Math.min(b.to, end) - start, before: b.from < start, after: b.to > end }))
    weeks.push({ start, days: daysFrom(start, 7), bars: weekBars })
  }
  return weeks
}

const monthStart = (month) => dayNumber(month, 1)
const monthEnd = (month) => dayNumber(month + 1, 1) - 1

// spans mark only their start day
const dotsOn = (n) => [...bars.filter((b) => b.from === n), ...(chips[n] || [])]

function Month({ month, weeks }) {
  return (
    <div className="vcal-month">
      <div className="vcal-weekdays">
        {WEEKDAYS.map((d) => <span key={d}>{d}</span>)}
      </div>
      {weeks.map((week) => (
        <div key={week.start} className="vcal-week">
          {week.days.map((day) => (
            <div key={day.n} className={`vcal-day${day.month !== month ? ' is-outside' : ''}`}>
              <span className="vcal-day-number">{day.day === 1 ? `${MONTHS[day.month - 1].slice(0, 3)} 1` : day.day}</span>
              <div className="vcal-day-items" style={{ marginTop: week.bars.length * BAR_HEIGHT }}>
                {(chips[day.n] || []).map((chip) => (
                  <span key={chip.title} className={`vcal-chip${chip.selected ? ' is-selected' : ''}`} style={{ '--cal-color': chip.color }}>
                    <span className="vcal-chip-dot" />
                    <span className="vcal-chip-title">{chip.title}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
          {week.bars.map((bar) => (
            <span
              key={bar.title}
              className={`vcal-bar${bar.era ? ' is-era' : ''}${bar.before ? ' continues-before' : ''}${bar.after ? ' continues-after' : ''}`}
              style={{
                left: `calc(${(bar.start / 7) * 100}% + 3px)`,
                width: `calc(${((bar.end - bar.start + 1) / 7) * 100}% - 6px)`,
                top: DAY_HEADER + bar.lane * BAR_HEIGHT,
                '--cal-color': bar.color,
                '--cal-fill': bar.era ? `color-mix(in srgb, ${bar.color} 30%, transparent)` : bar.color,
                '--cal-text': bar.era ? 'var(--color-text)' : readableText(bar.color),
              }}
            >
              <span className="vcal-bar-title">{bar.title}</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

function Year({ onPick }) {
  return (
    <div className="vcal-year">
      {MONTHS.map((name, i) => {
        const first = monthStart(i + 1)
        return (
          <button key={name} type="button" className="vcal-mini" onClick={() => onPick(i + 1)}>
            <span className="vcal-mini-title">{name}</span>
            <span className="vcal-mini-grid">
              {daysFrom(first, monthEnd(i + 1) - first + 1).map(({ n, day }) => {
                const dots = dotsOn(n)
                return (
                  <span key={n} className={`vcal-mini-day${dots.length ? ' has-items' : ''}`}
                    style={day === 1 ? { gridColumnStart: n - mondayOf(n) + 1 } : undefined}>
                    {day}
                    <span className="vcal-mini-dots">
                      {dots.map((dot) => <span key={dot.title} style={{ background: dot.color }} />)}
                    </span>
                  </span>
                )
              })}
            </span>
          </button>
        )
      })}
    </div>
  )
}

const Arrow = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
const PREVIOUS = 'm15 18-6-6 6-6'
const NEXT = 'm9 18 6-6-6-6'

export default function CalendarDemo({ switchable = false }) {
  const [mode, setMode] = useState('Month')
  const [month, setMonth] = useState(JULY)
  const isYear = mode === 'Year'
  const weeks = switchable
    ? weeksBetween(monthStart(month), monthEnd(month))
    : weeksBetween(dayNumber(JULY, 7), dayNumber(JULY, 27))

  return (
    <div className={`views-demo views-demo-calendar${switchable ? ' is-switchable' : ''}`} aria-hidden={switchable ? undefined : 'true'}>
      <div className="views-demo-canvas">
        <div className="vcal">
          <div className="vcal-toolbar">
            <div className="vcal-nav">
              {switchable ? (
                <>
                  <button type="button" className="vcal-nav-button" aria-label="Previous month"
                    disabled={isYear || month === 1} onClick={() => setMonth(month - 1)}><Arrow d={PREVIOUS} /></button>
                  <button type="button" className="vcal-nav-button" aria-label="Next month"
                    disabled={isYear || month === 12} onClick={() => setMonth(month + 1)}><Arrow d={NEXT} /></button>
                </>
              ) : (
                <>
                  <span className="vcal-nav-button"><Arrow d={PREVIOUS} /></span>
                  <span className="vcal-nav-button"><Arrow d={NEXT} /></span>
                </>
              )}
              <span className="vcal-title">{isYear ? YEAR : `${MONTHS[month - 1]} ${YEAR}`}</span>
            </div>
            <div className="vcal-segment" role={switchable ? 'group' : undefined} aria-label={switchable ? 'Calendar range' : undefined}>
              {['Month', 'Year'].map((name) => (switchable ? (
                <button key={name} type="button" className={mode === name ? 'is-active' : ''}
                  aria-pressed={mode === name} onClick={() => setMode(name)}>{name}</button>
              ) : (
                <span key={name} className={mode === name ? 'is-active' : ''}>{name}</span>
              )))}
            </div>
          </div>
          {isYear
            ? <Year onPick={(picked) => { setMonth(picked); setMode('Month') }} />
            : <Month month={month} weeks={weeks} />}
        </div>
      </div>
    </div>
  )
}
