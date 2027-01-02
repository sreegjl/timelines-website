import { HeroCanvas, HeroSidebarList } from './HeroDemo'

// The whole editor window, shown on the homepage and the wiki's Interface page
export default function EditorDemo() {
  return (
    <div className="hero-timeline">
      <div className="hero-titlebar">
        <div className="hero-titlebar-brand">
          <svg className="hero-titlebar-logo" viewBox="0 0 67 25" aria-hidden="true"><rect y="8.89844" width="28.2656" height="6.80469" /><rect x="35.0703" width="31.9297" height="7.32812" /><rect x="35.0703" y="16.75" width="31.9297" height="7.32812" /><path d="M28.2656 5C28.2656 2.23858 30.5042 0 33.2656 0H35.0703V24.0781H33.2656C30.5042 24.0781 28.2656 21.8395 28.2656 19.0781V5Z" /></svg>
          <span className="hero-titlebar-title">Ancient Greece</span>
        </div>
        <div className="hero-titlebar-views">
          <span className="hero-titlebar-view active"><svg viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 8h7" /><path d="M8 12h6" /><path d="M11 16h5" /></svg><span>Timeline</span></span>
          <span className="hero-titlebar-view"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" /><path d="M15 5.764v15" /><path d="M9 3.236v15" /></svg></span>
          <span className="hero-titlebar-view"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18" /></svg></span>
          <span className="hero-titlebar-view"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /><path d="M8 14h.01" /><path d="M12 14h.01" /><path d="M16 14h.01" /><path d="M8 18h.01" /><path d="M12 18h.01" /><path d="M16 18h.01" /></svg></span>
        </div>
        <div className="hero-titlebar-controls">
          <span className="hero-titlebar-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" /></svg></span>
          <span className="hero-titlebar-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M15 3v18" /></svg></span>
          <span className="hero-titlebar-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 9.9-1" /></svg></span>
          <span className="hero-titlebar-separator"></span>
          <span className="hero-titlebar-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg></span>
          <span className="hero-titlebar-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" /></svg></span>
          <span className="hero-titlebar-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg></span>
        </div>
      </div>
      <div className="hero-timeline-body">
        <div className="hero-actionbar">
          <button className="hero-actionbar-btn">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14" /><path d="M5 12h14" /></svg>
          </button>
          <button className="hero-actionbar-btn">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg>
          </button>
          <div className="hero-actionbar-divider"></div>
          <button className="hero-actionbar-btn">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5h20" /><path d="M6 12h12" /><path d="M9 19h6" /></svg>
          </button>
          <button className="hero-actionbar-btn">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /><circle cx="12" cy="12" r="3" /></svg>
          </button>
        </div>
        <div className="hero-sidebar">
          <div className="hs-header">
            <span className="hs-title">ancient-greece.timeline</span>
            <svg className="hs-menu" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            <span className="hs-toggle"><svg viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" /></svg></span>
          </div>
          <div className="hs-info">Ancient Greece</div>
          <div className="hs-controls">
            <div className="hs-tabs">
              <span className="hs-tab is-active"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h.01" /><path d="M3 12h.01" /><path d="M3 19h.01" /><path d="M8 5h13" /><path d="M8 12h13" /><path d="M8 19h13" /></svg></span>
              <span className="hs-tab"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" /><circle cx="7.5" cy="7.5" r=".5" fill="currentColor" /></svg></span>
              <span className="hs-tab"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" /></svg></span>
            </div>
            <span className="hs-new">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
              <span>New</span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </span>
          </div>
          <div className="hs-search-and-sort">
            <div className="hs-search">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
              <span>Search spans, events, eras...</span>
            </div>
            <span className="hs-sort"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 16-4 4-4-4" /><path d="M17 20V4" /><path d="m3 8 4-4 4 4" /><path d="M7 4v16" /></svg></span>
          </div>
          <div className="hs-tag-strip">
            <span className="hs-pill is-active"><span className="hs-pill-dot" />All</span>
            <span className="hs-pill"><span className="hs-pill-dot" style={{ background: '#7898b7' }} />politics</span>
            <span className="hs-pill"><span className="hs-pill-dot" style={{ background: '#ac6969' }} />war</span>
            <span className="hs-pill"><span className="hs-pill-dot" style={{ background: '#8aa37a' }} />culture</span>
          </div>
          <div className="hs-content">
            <HeroSidebarList />
          </div>
        </div>
        <div className="hero-timeline-inner">
          <HeroCanvas />
        </div>
        <div className="hero-panel">
          <div className="hrp-header">
            <span className="hrp-type">Event</span>
            <div className="hrp-actions">
              <span className="hrp-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /><path d="m15 5 4 4" /></svg></span>
              <span className="hrp-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6" /><path d="m21 3-7 7" /><path d="m3 21 7-7" /><path d="M9 21H3v-6" /></svg></span>
            </div>
          </div>
          <div className="hrp-content">
            <div className="hrp-view">
              <div className="hrp-group hrp-group-title"><label>name</label><div className="hrp-sep" /><p>Battle of Marathon</p></div>
              <div className="hrp-group"><label>date</label><div className="hrp-sep" /><p>490 BCE</p></div>
              <div className="hrp-group"><label>parent</label><div className="hrp-sep" /><span className="hrp-link">Athens</span></div>
              <div className="hrp-group hrp-group-chips">
                <label>tags</label><div className="hrp-sep" />
                <span className="hrp-chip"><span className="hs-pill-dot" style={{ background: '#ac6969' }} />war</span>
              </div>

              <div className="hrp-divider" />
              <div className="hrp-section-head">
                <span className="hrp-section-label">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M16 13H8" /><path d="M16 17H8" /><path d="M10 9H8" /></svg>
                  Note
                </span>
                <span className="hrp-section-right">
                  <span className="hrp-meta">312 words</span>
                  <svg className="hrp-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                </span>
              </div>
              <div className="hrp-note">
                <p>
                  The <strong>Battle of Marathon</strong> took place in 490 BC during the first <a href="#">Persian invasion of Greece</a>. It was fought between the citizens of <a href="#">Athens</a>, aided by <a href="#">Plataea</a>, and a Persian force commanded by Datis and Artaphernes.
                </p>
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Les_H%C3%A9ros_de_Marathon_Georges_Rochegrosse_1859.jpg/500px-Les_H%C3%A9ros_de_Marathon_Georges_Rochegrosse_1859.jpg" alt="The Heroes of Marathon" />
                <h3>Background</h3>
                <p>
                  The first Persian invasion was a response to Athenian support for the <a href="#">Ionian Revolt</a>. Darius I sent a naval expedition across the Aegean, sacking <em>Naxos</em> and <em>Eretria</em> before landing at Marathon.
                </p>
                <h3>The Battle</h3>
                <p>
                  The Athenian general <strong>Miltiades</strong> led roughly 10,000 hoplites against a larger Persian force. The Greek wings enveloped the Persian center in a double-envelopment. Herodotus records 6,400 Persian casualties against just 192 Athenian dead.
                </p>
                <blockquote>
                  <p>&ldquo;The Athenians at Marathon, fighting for the freedom of Greece, overthrew the might of the barbarians.&rdquo;</p>
                </blockquote>
                <h3>Aftermath</h3>
                <p>
                  The victory proved that Persian forces could be defeated, emboldening the Greek city-states for the <a href="#">second Persian invasion</a> a decade later. The legendary run of <a href="#">Pheidippides</a> from the battlefield to Athens gave rise to the modern marathon race.
                </p>
              </div>

              <div className="hrp-divider" />
              <div className="hrp-section-head">
                <span className="hrp-section-label">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>
                  Sources
                </span>
                <span className="hrp-section-right">
                  <span className="hrp-meta">3</span>
                  <svg className="hrp-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                </span>
              </div>
              <div className="hrp-sources">
                <div className="hrp-source"><div className="hrp-source-avatar">H</div><div className="hrp-source-info"><div className="hrp-source-title">Histories, Book VI</div><div className="hrp-source-host">Herodotus</div></div></div>
                <div className="hrp-source"><div className="hrp-source-avatar">L</div><div className="hrp-source-info"><div className="hrp-source-title">Life of Aristides</div><div className="hrp-source-host">Plutarch</div></div><span className="hrp-source-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></span></div>
                <div className="hrp-source"><div className="hrp-source-avatar">D</div><div className="hrp-source-info"><div className="hrp-source-title">Description of Greece</div><div className="hrp-source-host">Pausanias</div></div></div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scrollbar">
          <span className="hero-scrollbar-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" /></svg></span>
          <span className="hero-scrollbar-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 5H3" /><path d="M12 19H3" /><path d="M14 3v4" /><path d="M16 17v4" /><path d="M21 12h-9" /><path d="M21 19h-5" /><path d="M21 5h-7" /><path d="M8 10v4" /><path d="M8 12H3" /></svg></span>
          <div className="hero-scrollbar-track">
            <div className="hero-scrollbar-thumb"></div>
          </div>
          <div className="hero-scrollbar-year">500 BCE</div>
        </div>
      </div>
    </div>
  )
}
