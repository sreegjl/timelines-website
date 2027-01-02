const textOn = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  return r * 0.299 + g * 0.587 + b * 0.114 < 128 ? '#fff' : '#1a1a1a'
}

// The parts of the app that use theme colors the editor picture barely shows.
// The era and span have no color of their own, so they use the theme's defaults.
export default function ThemeDetailsDemo({ colors }) {
  return (
    <div className="theme-details">
      <div className="theme-details-canvas">
        <div className="theme-details-era" style={{ background: colors['light-bg'], color: textOn(colors['light-bg']) }}>Classical Greece</div>
        <div className="theme-details-span" style={{ background: colors['secondary-text'], color: textOn(colors['secondary-text']) }}>Delian League</div>
        <div className="theme-details-menu">
          <div>Edit Span</div>
          <div className="is-hovered">Duplicate Span</div>
          <div>Convert to Event</div>
          <div className="is-danger">Delete Span</div>
        </div>
      </div>
      <div className="theme-details-home">
        <div className="theme-details-search">Search timelines</div>
        <div className="theme-details-card">
          <div className="theme-details-title">Ancient Greece</div>
          <div className="theme-details-description">From the first Olympic Games in 776 BCE to the Roman sack of Corinth in 146 BCE.</div>
          <span className="theme-details-pill">History</span>
          <span className="theme-details-pill">Europe</span>
        </div>
      </div>
      <div className="theme-details-note">
        <div className="theme-details-note-head"><span className="theme-details-title">Note</span><span>thermopylae.md</span><span>27 words</span></div>
        <div>
          Leonidas and his Spartans held the pass at Thermopylae for <mark>three days</mark> against the army
          of <span className="theme-details-link">Xerxes I</span>. The Greek fleet won
          at <span className="theme-details-link">Salamis</span> <mark>later that year</mark>.
        </div>
      </div>
    </div>
  )
}
