// A cut-down copy of the app's month view (CalendarView.jsx), showing three weeks of July 1969

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const FIRST_MONDAY = Date.UTC(1969, 6, 7)
const DAY = 86400000
const BAR_HEIGHT = 15
const DAY_HEADER = 19

const APOLLO = '#5f7fa3'
const SOVIET = '#ac6969'
const ERA = '#F4D05A'

const dayIndex = (month, day) => Math.round((Date.UTC(1969, month - 1, day) - FIRST_MONDAY) / DAY)

// multi-day elements become bars, single days become chips, like the app
const bars = [
  { title: 'Space Race', color: ERA, era: true, from: dayIndex(6, 1), to: dayIndex(9, 1) },
  { title: 'Apollo 11', color: APOLLO, from: dayIndex(7, 16), to: dayIndex(7, 24) },
]
const chips = {
  [dayIndex(7, 13)]: [{ title: 'Luna 15 Launch', color: SOVIET }],
  [dayIndex(7, 16)]: [{ title: 'Liftoff', color: APOLLO }],
  [dayIndex(7, 20)]: [{ title: 'Moon Landing', color: APOLLO, selected: true }],
  [dayIndex(7, 21)]: [{ title: 'Luna 15 Crashes', color: SOVIET }],
  [dayIndex(7, 24)]: [{ title: 'Splashdown', color: APOLLO }],
}

const readableText = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  return r * 0.299 + g * 0.587 + b * 0.114 > 160 ? '#3A2E22' : '#fff'
}

export default function CalendarDemo() {
  const weeks = [0, 1, 2].map((w) => {
    const start = w * 7
    const end = start + 6
    const weekBars = bars
      .filter((b) => b.from <= end && b.to >= start)
      .map((b, lane) => ({ ...b, lane, start: Math.max(b.from, start) - start, end: Math.min(b.to, end) - start, before: b.from < start, after: b.to > end }))
    const days = Array.from({ length: 7 }, (_, d) => {
      const date = new Date(FIRST_MONDAY + (start + d) * DAY)
      return { n: start + d, day: date.getUTCDate(), month: date.getUTCMonth() + 1 }
    })
    return { start, days, bars: weekBars }
  })

  return (
    <div className="views-demo views-demo-calendar" aria-hidden="true">
      <div className="views-demo-canvas">
        <div className="vcal">
          <div className="vcal-toolbar">
            <div className="vcal-nav">
              <span className="vcal-nav-button"><svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6" /></svg></span>
              <span className="vcal-nav-button"><svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" /></svg></span>
              <span className="vcal-title">July 1969</span>
            </div>
            <div className="vcal-segment">
              <span className="is-active">Month</span>
              <span>Year</span>
            </div>
          </div>
          <div className="vcal-month">
            <div className="vcal-weekdays">
              {WEEKDAYS.map((d) => <span key={d}>{d}</span>)}
            </div>
            {weeks.map((week) => {
              const barsHeight = week.bars.length * BAR_HEIGHT
              return (
                <div key={week.start} className="vcal-week">
                  {week.days.map((day) => (
                    <div key={day.n} className={`vcal-day${day.month !== 7 ? ' is-outside' : ''}`}>
                      <span className="vcal-day-number">{day.day === 1 ? `${day.month === 8 ? 'Aug' : 'Jul'} 1` : day.day}</span>
                      <div className="vcal-day-items" style={{ marginTop: barsHeight }}>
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
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
