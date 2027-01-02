export default function EventsDemo() {
  return (
    <div className="feature-demo feature-demo-events" aria-hidden="true">
      <div className="events-demo-stack">
        <div className="event-preview-item event-preview-item-left">
          <div className="promo-event event promo-event-secondary">
            <div className="event-text-content">
              <div className="event-title">Socrates is sentenced to death in Athens</div>

              <div className="event-date">
                <span className="event-year">399 BCE</span>
                <span className="pinned-tag">Athens</span>
                <span className="pinned-tag">Philosophy</span>
              </div>
            </div>
          </div>
          <div className="event-connector"></div>
        </div>

        <div className="event-preview-item event-preview-item-right">
          <div className="promo-event event">
            <div className="event-text-content">
              <div className="event-title">Alexander the Great begins his Persian campaign</div>

              <div className="event-date">
                <span className="event-year">334 BCE</span>
                <span className="pinned-tag">Macedon</span>
                <span className="pinned-tag">War</span>
              </div>
            </div>
          </div>
          <div className="event-connector"></div>
        </div>
      </div>
    </div>
  )
}
