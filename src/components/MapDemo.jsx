import { useState } from 'react'

// Positions are screen pixels in a 560×276 frame, measured when the two map images were rendered
// (OpenStreetMap tiles through MapLibre, as the app draws them), so pins and routes line up with the tiles.
const W = 560
const H = 276

const ATHENS = '#7898b7'
const PERSIA = '#b98a4e'
const MACEDON = '#6d7d97'
const PTOLEMY = '#5e9a8e'

// Routes run through bend points like the app's bent legs, drawn as smooth curves.
const scenes = {
  flat: {
    image: 'map-flat.webp',
    routes: [
      // the Persian fleet crosses from Eretria; the Athenians march out north of Mount Pentelicus
      { color: PERSIA, legs: [[[204.7, 37.8], [271.6, 77.8], [301.7, 142.3], [280, 168.3]]] },
      { color: ATHENS, legs: [[[178.4, 261.3], [229.8, 206.1], [280, 168.3]]] },
    ],
    markers: [
      { x: 204.7, y: 37.8, color: PERSIA },
      { x: 178.4, y: 261.3, color: ATHENS },
      { x: 280, y: 168.3, color: ATHENS, selected: true, card: { title: 'Battle of Marathon', year: '490 BCE', tags: ['Athens', 'War'] } },
    ],
  },
  globe: {
    image: 'map-globe.webp',
    globe: { x: 280, y: 138, r: 284 },
    routes: [
      { color: MACEDON, legs: [
        [[142.1, 68.8], [189, 86.2], [225.8, 115]],
        [[225.8, 115], [252.7, 112.1], [280, 121.4]],
        [[280, 121.4], [312.5, 169.3], [355.6, 177.8]],
      ] },
    ],
    markers: [
      { x: 142.1, y: 68.8, color: MACEDON },
      { x: 225.8, y: 115, color: MACEDON },
      { x: 174.7, y: 162.1, color: PTOLEMY },
      { x: 355.6, y: 177.8, color: MACEDON },
      { x: 280, y: 121.4, color: MACEDON, selected: true, card: { title: 'Battle of Gaugamela', year: '331 BCE', tags: ['Macedon', 'War'] } },
    ],
  },
}

// Catmull-Rom through the bend points, as cubic Béziers
function curve(points) {
  const segs = []
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]
    const [p1, p2] = [points[i], points[i + 1]]
    const p3 = points[i + 2] ?? p2
    segs.push([p1, [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6], p2])
  }
  return segs
}

const bezier = ([a, b, c, d], t) => {
  const u = 1 - t
  return [0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k])
}

const pathOf = (segs) => `M ${segs[0][0].join(' ')} ` + segs.map(([, b, c, d]) => `C ${b.join(' ')} ${c.join(' ')} ${d.join(' ')}`).join(' ')

// the app puts one arrow halfway along each leg, pointing along it
function legArrow(segs) {
  const samples = segs.flatMap((seg) => Array.from({ length: 24 }, (_, i) => bezier(seg, i / 24))).concat([segs.at(-1)[3]])
  const lengths = samples.slice(1).map((p, i) => Math.hypot(p[0] - samples[i][0], p[1] - samples[i][1]))
  let half = lengths.reduce((a, b) => a + b, 0) / 2
  for (let i = 0; i < lengths.length; i++) {
    if (half <= lengths[i]) {
      const [a, b] = [samples[i], samples[i + 1]]
      return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, angle: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI }
    }
    half -= lengths[i]
  }
  return null
}

const pct = (x, y) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` })

function Marker({ marker }) {
  return (
    <>
      <svg className={`views-map-marker${marker.selected ? ' is-selected' : ''}`} style={pct(marker.x, marker.y)} viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill={marker.color} />
        <circle cx="12" cy="12" r="3.5" fill="white" opacity="0.7" />
      </svg>
      {marker.card && (
        <div className="views-map-event" style={{ ...pct(marker.x, marker.y), '--marker-color': marker.color }}>
          <div className="views-map-event-head">
            <div className="views-map-event-kind">Event</div>
            <span className="event-year">{marker.card.year}</span>
          </div>
          <div className="event-title">{marker.card.title}</div>
          <div className="event-date">
            {marker.card.tags.map((tag) => <span key={tag} className="pinned-tag">{tag}</span>)}
          </div>
        </div>
      )}
    </>
  )
}

export default function MapDemo() {
  const [mode, setMode] = useState('flat')
  const scene = scenes[mode]
  return (
    <div className="views-demo views-demo-map">
      <div className={`views-demo-canvas${scene.globe ? ' is-globe' : ''}`}>
        <div className="views-map-scene" aria-hidden="true">
          <svg className="views-map-lines" viewBox={`0 0 ${W} ${H}`}>
            {scene.globe && (
              <>
                <defs>
                  <radialGradient id="views-globe-glow" gradientUnits="userSpaceOnUse" cx={scene.globe.x} cy={scene.globe.y} r={scene.globe.r * 1.4}>
                    <stop offset={0.98 / 1.4} className="views-globe-glow-inner" />
                    <stop offset={1.06 / 1.4} className="views-globe-glow-mid" />
                    <stop offset="1" className="views-globe-glow-outer" />
                  </radialGradient>
                </defs>
                <rect width={W} height={H} fill="url(#views-globe-glow)" />
              </>
            )}
          </svg>
          <img className="views-map-image" src={`${import.meta.env.BASE_URL}${scene.image}`} alt="" />
          <svg className="views-map-lines" viewBox={`0 0 ${W} ${H}`}>
            {scene.routes.map((route, i) => (
              <g key={i} style={{ color: route.color }}>
                {route.legs.map((leg, j) => {
                  const segs = curve(leg)
                  const arrow = legArrow(segs)
                  return (
                    <g key={j}>
                      <path className="views-map-route" d={pathOf(segs)} />
                      {arrow && (
                        <path className="views-map-route-arrow" d="M -5 -5 L 5 0 L -5 5 L -2 0 Z"
                          transform={`translate(${arrow.x} ${arrow.y}) rotate(${arrow.angle})`} />
                      )}
                    </g>
                  )
                })}
              </g>
            ))}
          </svg>
          {scene.markers.map((m, i) => <Marker key={`${mode}-${i}`} marker={m} />)}
        </div>
        <div className="views-map-mode" role="group" aria-label="Map style">
          <button type="button" className={mode === 'flat' ? 'is-active' : ''} aria-pressed={mode === 'flat'} onClick={() => setMode('flat')}>2D</button>
          <button type="button" className={mode === 'globe' ? 'is-active' : ''} aria-pressed={mode === 'globe'} onClick={() => setMode('globe')}>3D</button>
        </div>
      </div>
    </div>
  )
}
