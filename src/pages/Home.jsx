import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { getThemeById } from '../data/themes'
import usePageMeta from '../hooks/usePageMeta'
import { softwareApplication } from '../data/structuredData'
import { faq, faqLd } from '../data/faq'
import GplV3Logo from '../components/GplV3Logo'
import { HeroCanvas, HeroSidebarList } from '../components/HeroDemo'
import GroupsDemo from '../components/GroupsDemo'
import PropertiesDemo from '../components/PropertiesDemo'
import MapDemo from '../components/MapDemo'
import CalendarDemo from '../components/CalendarDemo'

function ViewsCarousel({ children }) {
  const trackRef = useRef(null)
  const [page, setPage] = useState({ index: 0, count: 1 })

  // a page is however many cards fit, so the arrows disable correctly whether two cards show or one
  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined
    const update = () => {
      const card = track.firstElementChild
      if (!card) return
      const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0)
      const perView = Math.max(1, Math.round((track.clientWidth + 1) / step))
      const count = Math.max(1, track.children.length - perView + 1)
      setPage({ index: Math.min(count - 1, Math.round(track.scrollLeft / step)), count })
    }
    update()
    track.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      track.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const goTo = (index) => {
    const track = trackRef.current
    const card = track?.children[index]
    if (card) track.scrollTo({ left: card.offsetLeft - track.firstElementChild.offsetLeft })
  }

  return (
    <div className="views-carousel">
      <div className="views-grid" ref={trackRef}>
        {children}
      </div>
      <div className="views-carousel-nav">
        <button type="button" className="views-carousel-btn" aria-label="Previous view" disabled={page.index === 0} onClick={() => goTo(page.index - 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
        </button>
        <button type="button" className="views-carousel-btn" aria-label="Next view" disabled={page.index >= page.count - 1} onClick={() => goTo(page.index + 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
        </button>
      </div>
    </div>
  )
}

function Home({ activeThemeId, onThemeSelect }) {
  usePageMeta({ jsonLd: [softwareApplication, faqLd] })
  const [checklist, setChecklist] = useState([true, true, false])
  const toggleCheck = (i) => setChecklist((prev) => prev.map((v, j) => (j === i ? !v : v)))

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    document.querySelectorAll('.scroll-reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="page home">
      {/* ── Hero ── */}
      <section className="hero">
        <span className="hero-eyebrow">Free &amp; Open Source</span>
        <h1>
          Visualize your <span className="accent">Notes.</span>
        </h1>
        <p className="hero-subtitle">
          Create interactive timelines for worldbuilding and history. Local&#8209;first and fully open source.
        </p>
        <div className="hero-buttons">
          <Link to="/download" className="btn btn-primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download Alpha
          </Link>
          <a href="https://github.com/sreegjl/timelines" className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
            </svg>
            View on GitHub
          </a>
        </div>

        <div className="hero-demo" aria-hidden="true">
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
        </div>
      </section>

      {/* ── Features ── */}
      <section className="features scroll-reveal" id="features">
        <div className="features-heading">
          <span className="features-eyebrow">The Building Blocks</span>
          <h2>Events, Spans, and Eras.</h2>
          <p className="features-intro">
            Place a moment at a single point, stretch a period across centuries, and layer broad eras behind it all
            {' '}with three primitives that compose into any timeline you can imagine.
          </p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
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
            <div className="feature-card-body">
              <h3>Events</h3>
              <p>Pin a dated moment, parent it to a span, and customize it with thumbnail images and icons so key moments stand out at a glance.</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-demo feature-demo-spans" aria-hidden="true">
              <div className="promo-span-frame">
                <div className="promo-span-demo">
                  <div className="connectors-layer">
                    <div className="span-connector-branch-rise"></div>
                    <div className="span-connector-branch-run"></div>
                    <div className="span-connector-sparta-drop"></div>
                    <div className="span-connector-sparta-run"></div>
                  </div>

                  <div className="spans-layer">
                    <div className="span-item span-athens">
                      <span className="span-title">Athens</span>
                      <span className="span-years">1068 - 146 BCE</span>
                    </div>

                    <div className="span-item span-delian">
                      <span className="span-title">Delian League</span>
                      <span className="span-years">478 - 404 BCE</span>
                    </div>

                    <div className="span-item span-sparta">
                      <span className="span-title">Sparta</span>
                      <span className="span-years">900 - 146 BCE</span>
                    </div>

                    <div className="span-item span-peloponnesian">
                      <span className="span-title">Peloponnesian League</span>
                      <span className="span-years">550 - 366 BCE</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="feature-card-body">
              <h3>Spans</h3>
              <p>Draw a period that runs from one date to another. Spans can branch from or merge into other spans to show how timelines split and converge.</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-demo feature-demo-eras" aria-hidden="true">
              <div className="era-demo-frame">
                <div className="era-layer era-layer-top">
                  <div className="demo-era demo-era-archaic">Archaic</div>
                  <div className="demo-era demo-era-classical">Classical</div>
                  <div className="demo-era demo-era-hellenistic">Hellenistic</div>
                </div>
                <div className="era-layer era-layer-middle">
                  <div className="demo-era demo-era-greece">Ancient Greece</div>
                </div>
              </div>
            </div>
            <div className="feature-card-body">
              <h3>Eras</h3>
              <p>Wrap stretches of time into named eras that wash across the whole canvas, giving structure and rhythm to even the busiest timeline.</p>
            </div>
          </div>
        </div>
        <div className="features-grid features-grid-wide">
          <div className="feature-card">
            <GroupsDemo />
            <div className="feature-card-body">
              <h3>Groups &amp; Tags</h3>
              <p>Nest related events and spans together, collapse what you&rsquo;re not working on, and filter by tag.</p>
            </div>
          </div>

          <div className="feature-card">
            <PropertiesDemo />
            <div className="feature-card-body">
              <h3>Custom Properties</h3>
              <p>Keep track of characters, locations, artifacts, story arcs, or anything else, each with its own fields and links.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="notes-section scroll-reveal" id="notes">
        <div className="notes-copy">
          <span className="notes-eyebrow">Linked Notes</span>
          <h2>Keep your research beside the timeline.</h2>
          <p className="notes-intro">
            Attach .md notes, sources, and MediaWiki content to any timeline element in the right panel. Set your
            notes folder to an existing vault to keep your research, lore, and context right alongside your
            timeline.
          </p>
        </div>
        <div className="notes-panel-demo" aria-hidden="true">
            <div className="notes-panel-head">
              <span>Event</span>
              <div className="notes-panel-actions">
                <span className="notes-action-button">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 20h8" />
                    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
                  </svg>
                </span>
                <span className="notes-action-button">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M10 4v6H4" />
                    <path d="M14 20v-6h6" />
                    <path d="M10 10 3 3" />
                    <path d="M14 14l7 7" />
                  </svg>
                </span>
              </div>
            </div>

            <div className="notes-panel-body">
              <div className="notes-props">
                <div className="notes-prop">
                  <span className="notes-prop-key">name</span>
                  <span className="notes-prop-dots"></span>
                  <span className="notes-prop-value strong">Death of Alexander the Great</span>
                </div>
                <div className="notes-prop">
                  <span className="notes-prop-key">date</span>
                  <span className="notes-prop-dots"></span>
                  <span className="notes-prop-value mono">323 BCE</span>
                </div>
                <div className="notes-prop">
                  <span className="notes-prop-key">parent</span>
                  <span className="notes-prop-dots"></span>
                  <span className="notes-prop-value link">Kingdom of Macedon</span>
                </div>
              </div>

              <details className="notes-collapse" open>
                <summary className="notes-section-head">
                  <svg className="notes-section-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                    <path d="M14 3v6h6" />
                  </svg>
                  <span>Note</span>
                  <span className="notes-section-meta">markdown · 521 words</span>
                  <svg className="notes-section-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" /></svg>
                </summary>
                <div className="notes-article-body">
                  <p>
                    <strong>Alexander the Great</strong> died in <a href="#">Babylon</a> in June 323 BC after a
                    brief but severe illness. Ancient sources describe fever, weakness, and an inability to speak
                    in his final days. The exact cause remains <em>uncertain</em>, with possibilities including
                    infection, typhoid, malaria, or complications from wounds.
                  </p>
                  <h3 className="mt">Proposed Causes</h3>
                  <ul>
                    <li><a href="#">Typhoid fever</a> complicated by bowel perforation</li>
                    <li>Acute <em>malaria</em>, possibly falciparum strain</li>
                    <li>Complications from chronic <strong>battle wounds</strong> and heavy drinking</li>
                  </ul>
                  <blockquote>
                    &ldquo;When asked to whom he left his empire, Alexander replied: <em>to the strongest.</em>&rdquo;
                    {' '}— Diodorus Siculus
                  </blockquote>
                  <p>
                    His body was initially placed in a gold sarcophagus, later transferred
                    to <a href="#">Alexandria</a> by <a href="#">Ptolemy I</a>, where it remained a site of
                    pilgrimage for centuries. Both <a href="#">Julius Caesar</a> and <a href="#">Augustus</a> visited
                    the tomb. Its location has been lost since late antiquity.
                  </p>
                  <div className="notes-embed">
                    <div className="notes-embed-thumb">
                      <img src={`${import.meta.env.BASE_URL}yt-crash-course-thumb.jpg`} alt="YouTube video" />
                      <div className="notes-embed-top">
                        <img className="notes-embed-pfp" src={`${import.meta.env.BASE_URL}yt-crash-course-pfp.jpg`} alt="Crash Course" />
                        <div className="notes-embed-top-text">
                          <div className="notes-embed-title">Alexander the Great: Crash Course World History #8</div>
                          <div className="notes-embed-channel">Crash Course</div>
                        </div>
                      </div>
                      <div className="notes-embed-play">
                        <svg viewBox="0 0 68 48" aria-hidden="true">
                          <path d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.64 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z" fill="red" />
                          <path d="M45 24 27 14v20" fill="#fff" />
                        </svg>
                      </div>
                      <div className="notes-embed-bar">
                        <div className="notes-embed-progress">
                          <div className="notes-embed-progress-fill"></div>
                        </div>
                        <div className="notes-embed-controls">
                          <div className="notes-embed-controls-left">
                            <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="5 3 19 12 5 21" fill="#fff" /></svg>
                            <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="5 4 15 12 5 20" fill="#fff" /><line x1="19" y1="5" x2="19" y2="19" stroke="#fff" strokeWidth="2" /></svg>
                            <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19" fill="#fff" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" stroke="#fff" strokeWidth="1.5" fill="none" /></svg>
                            <span className="notes-embed-time">0:00 / 11:01</span>
                          </div>
                          <div className="notes-embed-controls-right">
                            <a className="notes-embed-yt-btn" href="https://youtu.be/0LsrkWDCvxg" target="_blank" rel="noopener noreferrer">
                              <svg viewBox="0 0 68 48" aria-hidden="true">
                                <path d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.64 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z" fill="red" />
                                <path d="M45 24 27 14v20" fill="#fff" />
                              </svg>
                              Watch on YouTube
                            </a>
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" stroke="#fff" strokeWidth="1.5" fill="none" /></svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <h3 className="mt">Aftermath</h3>
                  <p>
                    His sudden death at age 32 left no clear successor and triggered
                    the <a href="#">Wars of the Diadochi</a>, a forty-year struggle among his generals to
                    divide the empire. <mark>Perdiccas initially held the regency</mark>, but was assassinated
                    within two years. By 281 BC the empire had fractured into the <a href="#">Ptolemaic</a>,{' '}
                    <a href="#">Seleucid</a>, and <a href="#">Antigonid</a> kingdoms.
                  </p>
                  <h3 className="mt">Reading List</h3>
                  <ul className="notes-checklist">
                    {['The Campaigns of Alexander, Arrian', 'Alexander of Macedon, Peter Green', 'Ghost on the Throne, James Romm'].map((item, i) => (
                      <li key={i} className={checklist[i] ? 'checked' : ''} onClick={() => toggleCheck(i)}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </details>

              <details className="notes-collapse" open>
                <summary className="notes-section-head">
                  <svg className="notes-section-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
                  </svg>
                  <span>Wiki</span>
                  <span className="notes-section-meta">
                    Linked Article
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5" /><path d="M10 14 19 5" /><path d="M19 14v5h-14v-14h5" /></svg>
                  </span>
                  <svg className="notes-section-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" /></svg>
                </summary>
                <div className="notes-wiki-body">
                  <div className="notes-wiki-infobox">
                    <div className="notes-wiki-infobox-title">Death of Alexander the Great</div>
                    <figure className="notes-wiki-figure">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Dying_Alexander.jpg/250px-Dying_Alexander.jpg" alt="Dying Alexander" />
                      <figcaption>Dying Alexander, copy of a 2nd&#8209;century BC sculpture<br />Photo: <a href="https://commons.wikimedia.org/wiki/File:Dying_Alexander.jpg" target="_blank" rel="noopener noreferrer">Urek Meniashvili</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a></figcaption>
                    </figure>
                    <div className="notes-wiki-infobox-row">
                      <span className="notes-wiki-infobox-label">Date</span>
                      <span className="notes-wiki-infobox-data">10 or 11 June 323 BC</span>
                    </div>
                    <div className="notes-wiki-infobox-row">
                      <span className="notes-wiki-infobox-label">Location</span>
                      <span className="notes-wiki-infobox-data"><a href="#">Palace of Nebuchadnezzar II</a>, <a href="#">Babylon</a></span>
                    </div>
                    <div className="notes-wiki-infobox-row">
                      <span className="notes-wiki-infobox-label">Cause</span>
                      <span className="notes-wiki-infobox-data">Disputed (<a href="#">typhoid</a>, <a href="#">malaria</a>, <a href="#">poisoning</a>)</span>
                    </div>
                    <div className="notes-wiki-infobox-row">
                      <span className="notes-wiki-infobox-label">Buried</span>
                      <span className="notes-wiki-infobox-data"><a href="#">Alexandria</a>, Egypt</span>
                    </div>
                  </div>
                  <p>
                    The <strong>death of Alexander the Great</strong> and subsequent related events have been the
                    subjects of debates. According to a <a href="#">Babylonian astronomical diary</a>, Alexander
                    died in the palace of <a href="#">Nebuchadnezzar II</a> in <a href="#">Babylon</a> between
                    the evening of 10 June and the evening of 11 June 323 BC, at the age of 32.
                  </p>
                  <p>
                    Macedonians and local residents wept at the news of the death, while <a href="#">Achaemenid</a> subjects
                    were forced to shave their heads. The mother of <a href="#">Darius III</a>, <a href="#">Sisygambis</a>,
                    upon learning of Alexander's death, refused to eat and died five days later.
                  </p>
                  <h4>Background</h4>
                  <p>
                    In February 323 BC, Alexander ordered his armies to prepare for the march
                    to <a href="#">Babylon</a>. According to <a href="#">Arrian</a>, <a href="#">Chaldean</a> astrologers
                    warned Alexander against entering the city, claiming their deity <a href="#">Bel</a> had
                    cautioned that doing so would prove fatal.
                  </p>
                  <h4>Account of his final days</h4>
                  <p>
                    According to <a href="#">Plutarch</a>, Alexander held a banquet for his companion <a href="#">Medius of Larissa</a>.
                    After drinking heavily he was seized with a fever. Over the next eleven days his condition
                    steadily worsened. By June 9 he could no longer speak, and his soldiers were admitted one by
                    one to file past his bed. He reportedly acknowledged each with a slight movement of his eyes.
                  </p>
                  <h4>Succession</h4>
                  <p>
                    When asked to whom he left his empire, he is said to have whispered
                    {' '}<em>&ldquo;to the strongest.&rdquo;</em> His generals, the <a href="#">Diadochi</a>, immediately
                    began positioning themselves for power. <a href="#">Perdiccas</a> assumed the regency, while
                    {' '}<a href="#">Ptolemy</a> seized Egypt, <a href="#">Seleucus</a> took Mesopotamia, and
                    {' '}<a href="#">Antigonus</a> claimed Anatolia. Their conflicts lasted over forty years.
                  </p>
                </div>
              </details>

              <details className="notes-collapse" open>
                <summary className="notes-section-head">
                  <svg className="notes-section-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M10 13a5 5 0 0 1 0-7l1.5-1.5a5 5 0 0 1 7 7L17 13" />
                    <path d="M14 11a5 5 0 0 1 0 7L12.5 19.5a5 5 0 0 1-7-7L7 11" />
                  </svg>
                  <span>Sources</span>
                  <span className="notes-section-meta">2</span>
                  <svg className="notes-section-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" /></svg>
                </summary>

                <div className="notes-source-list">
                  <div className="notes-source-row">
                    <div className="notes-source-type">T</div>
                    <div className="notes-source-copy">
                      <div className="notes-source-title">Ancient Greece</div>
                      <div className="notes-source-subtitle">Thomas R. Martin</div>
                    </div>
                  </div>

                  <div className="notes-source-row">
                    <div className="notes-source-type">T</div>
                    <div className="notes-source-copy">
                      <div className="notes-source-title">Alexander the Great</div>
                      <div className="notes-source-subtitle">Robin Lane Fox</div>
                    </div>
                    <svg className="notes-source-link" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M14 5h5v5" />
                      <path d="M10 14 19 5" />
                      <path d="M19 14v5h-14v-14h5" />
                    </svg>
                  </div>
                </div>
              </details>
            </div>
        </div>
      </section>

      {/* ── Marketplace ── */}
      <section className="views-section scroll-reveal" id="views">
        <div className="views-heading">
          <span className="views-eyebrow">Multiple Views</span>
          <h2>More than a timeline.</h2>
          <p className="views-intro">
            Access the same timeline data through multiple interfaces, with map, spreadsheet, and calendar views.
          </p>
        </div>

        <ViewsCarousel>
          <div className="views-card">
            <MapDemo />
            <div className="views-card-body">
              <h3>Map View</h3>
              <p>
                Give any event or span coordinates and watch your timeline unfold across geography, with campaigns, trade
                routes, and migrations traced where they actually happened.
              </p>
            </div>
          </div>

          <div className="views-card">
            <SpreadsheetDemo />
            <div className="views-card-body">
              <div className="views-card-head">
                <h3>Spreadsheet View</h3>
              </div>
              <p>
                Flip the whole canvas into a sortable table to edit dates, rename entries, and bulk-fix details,
                then jump straight back to the timeline.
              </p>
            </div>
          </div>

          <div className="views-card">
            <CalendarDemo />
            <div className="views-card-body">
              <h3>Calendar View</h3>
              <p>
                Lay dated timelines out by month or by year, with events as chips on their day and spans stretching
                across the weeks they cover.
              </p>
            </div>
          </div>
        </ViewsCarousel>
      </section>

      <section className="marketplace scroll-reveal" id="marketplace">
        <div className="marketplace-copy">
          <span className="marketplace-eyebrow">Fully Customizable</span>
          <h2>A marketplace for themes.</h2>
          <p className="marketplace-intro">
            Recolor the entire app or set different themes for each timeline with 100+ community themes. One tap
            to install, one tap to enable.
          </p>
          <a
            href="https://github.com/sreegjl/timelines-marketplace"
            className="marketplace-cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            Browse the marketplace
            <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="marketplace-panel">
          <div className="marketplace-grid">
            <MarketplaceThemeCard
              themeId="parchment_v2"
              isActive={activeThemeId === 'parchment_v2'}
              onSelect={onThemeSelect}
              name="Parchment"
              meta="by Timelines · light"
              colors={['#6B5038', '#A9754B', '#D9C1A0', '#EADBC2', '#F6ECDD']}
            />
            <MarketplaceThemeCard
              themeId="nebula"
              isActive={activeThemeId === 'nebula'}
              onSelect={onThemeSelect}
              name="Nebula"
              meta="by Timelines · light"
              action="Enable"
              colors={['#1F365B', '#466F9E', '#8BB6D9', '#C0D5E7', '#D8E5F0']}
            />
            <MarketplaceThemeCard
              themeId="light"
              isActive={activeThemeId === 'light'}
              onSelect={onThemeSelect}
              name="Regal"
              meta="by Timelines · warm"
              action="Enable"
              colors={['#8D2E26', '#B84B31', '#D99C2B', '#E6D7AC', '#F1E7D3']}
            />
            <MarketplaceThemeCard
              themeId="dark"
              isActive={activeThemeId === 'dark'}
              onSelect={onThemeSelect}
              name="Pixel Quest"
              meta="by Timelines · dark"
              action="Enable"
              colors={['#3340B5', '#546BCB', '#F2C33A', '#C3CCE8', '#DDE2F1']}
            />
          </div>
        </div>
      </section>


      {/* ── Sync & Publish ── */}
      <section className="sync-section scroll-reveal" id="sync">
        <SyncPublishDemo />
        <div className="sync-copy">
          <span className="sync-eyebrow">Sync and Publish</span>
          <h2>Sync freely.</h2>
          <p className="sync-intro">
            Connect your library to a GitHub repo you own. Every device stays in step, every sync is a
            {' '}version you can restore, and any timeline in a public repo gets a link that opens in the
            {' '}browser with its images and notes intact. You can also export any timeline as a PNG or MP4.
          </p>
        </div>
      </section>

      {/* ── Open Source ── */}
      <section className="faq-section" id="faq">
        <div className="faq-head">
          <span className="sync-eyebrow">FAQ</span>
          <h2>Questions, answered.</h2>
        </div>
        <div className="faq-list">
          {faq.map(({ question, answer, link }) => (
            <details key={question} className="faq-item">
              <summary>
                <h3>{question}</h3>
                <svg className="faq-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" /></svg>
              </summary>
              <p>
                {answer}
                {link && (
                  <>
                    {' '}
                    <Link to={link.to}>{link.label} <span aria-hidden="true">&rarr;</span></Link>
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="open-source">
        <div className="open-source-inner">
          <div className="open-source-text">
            <span className="open-source-label">Open Source, Forever</span>
            <h2>Built in the open.</h2>
            <p>Timelines is GPL-3.0 licensed and free for everyone: no paid tier, no accounts, no ads. Donations and shop purchases help support ongoing development.</p>
            <div className="open-source-buttons">
              <a href="https://ko-fi.com/sreegjl" className="btn btn-primary btn-donate-cta" target="_blank" rel="noopener noreferrer">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path className="btn-donate-heart-fill" d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.04 3 5.5l7 7Z" />
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.04 3 5.5l7 7Z" />
                </svg>
                Donate
              </a>
              <a href="https://github.com/sreegjl/timelines" className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58 0-.29-.01-1.24-.02-2.25-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.02 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.19.7.8.58A12.01 12.01 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
                Star on GitHub
              </a>
            </div>
          </div>
          <div className="open-source-stats">
            <div className="open-source-stat">
              <a href="https://www.gnu.org/licenses/gpl-3.0.en.html" target="_blank" rel="noopener noreferrer" className="open-source-gpl">
                <GplV3Logo className="open-source-gpl-mark" />
              </a>
              <span className="open-source-stat-desc">Free and open-source, always</span>
            </div>
            <div className="open-source-stat">
              <span className="open-source-stat-value">100%</span>
              <span className="open-source-stat-desc">Local-first, your notes stay on device</span>
            </div>
          </div>
        </div>
      </section>

      <div className="home-survey-wrap">
        <div className="survey-callout">
          <p>Help shape the future of Timelines. Takes under 2 minutes.</p>
          <a href="https://forms.gle/uaz1rn4JJ6BEfaEw7" className="btn btn-primary survey-callout-btn" target="_blank" rel="noopener noreferrer">
            Take the Survey <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>

    </div>
  )
}

const spreadsheetRows = [
  { type: 'Span', name: 'Athens', parent: 'Ancient Greece', tags: 'polis', start: '1068 BCE', end: '146 BCE' },
  { type: 'Event', name: 'First Olympic Games', parent: 'Olympia', tags: 'sport', start: '776 BCE', end: '—' },
  { type: 'Era', name: 'Classical Period', parent: 'Ancient Greece', tags: 'culture', start: '480 BCE', end: '323 BCE' },
  { type: 'Event', name: 'Battle of Marathon', parent: 'Athens', tags: 'war', start: '490 BCE', end: '—' },
  { type: 'Span', name: 'Macedon', parent: 'Ancient Greece', tags: 'kingdom', start: '808 BCE', end: '146 BCE' },
  { type: 'Event', name: 'Death of Alexander', parent: 'Macedon', tags: 'succession', start: '323 BCE', end: '—' },
  { type: 'Span', name: 'Delian League', parent: 'Athens', tags: 'alliance', start: '478 BCE', end: '404 BCE' },
  { type: 'Event', name: 'Battle of Thermopylae', parent: 'Sparta', tags: 'war', start: '480 BCE', end: '—' },
  { type: 'Span', name: 'Sparta', parent: 'Ancient Greece', tags: 'polis', start: '900 BCE', end: '146 BCE' },
  { type: 'Era', name: 'Hellenistic Period', parent: 'Ancient Greece', tags: 'culture', start: '323 BCE', end: '31 BCE' },
  { type: 'Event', name: 'Peloponnesian War', parent: 'Ancient Greece', tags: 'war', start: '431 BCE', end: '404 BCE' },
]

function SpreadsheetDemo() {
  const [sortKey, setSortKey] = useState(null)
  const [sortAsc, setSortAsc] = useState(true)

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc)
    } else {
      setSortKey(key)
      setSortAsc(true)
    }
  }

  const parseDate = (str) => {
    if (str === '—') return Infinity
    const num = parseInt(str)
    return str.includes('BCE') ? -num : num
  }

  const sorted = sortKey
    ? [...spreadsheetRows].sort((a, b) => {
        let cmp
        if (sortKey === 'start' || sortKey === 'end') {
          cmp = parseDate(a[sortKey]) - parseDate(b[sortKey])
        } else {
          cmp = a[sortKey].localeCompare(b[sortKey])
        }
        return sortAsc ? cmp : -cmp
      })
    : spreadsheetRows

  const sortIcon = (key) =>
    sortKey === key ? (sortAsc ? '▲' : '▼') : '▲'

  return (
    <div className="views-demo views-demo-table" aria-hidden="true">
      <div className="views-demo-canvas">
        <div className="views-table-demo">
          <div className="views-table-inner">
            <div className="views-table-head">
              <span className={`views-table-sortable${sortKey === 'type' ? ' is-sorted' : ''}`} onClick={() => handleSort('type')}>Type <span className="views-table-sort-icon">{sortIcon('type')}</span></span>
              <span className={`views-table-sortable${sortKey === 'name' ? ' is-sorted' : ''}`} onClick={() => handleSort('name')}>Name <span className="views-table-sort-icon">{sortIcon('name')}</span></span>
              <span className={`views-table-sortable${sortKey === 'tags' ? ' is-sorted' : ''}`} onClick={() => handleSort('tags')}>Tags <span className="views-table-sort-icon">{sortIcon('tags')}</span></span>
              <span className={`views-table-sortable${sortKey === 'start' ? ' is-sorted' : ''}`} onClick={() => handleSort('start')}>Start <span className="views-table-sort-icon">{sortIcon('start')}</span></span>
              <span className={`views-table-sortable${sortKey === 'end' ? ' is-sorted' : ''}`} onClick={() => handleSort('end')}>End <span className="views-table-sort-icon">{sortIcon('end')}</span></span>
            </div>
            <div className="views-table-scroll">
              {sorted.map((row) => (
                <div key={row.name} className={`views-table-row${row.name === 'Battle of Marathon' ? ' selected' : ''}`}>
                  <span className="views-table-type">{row.type}</span>
                  <span className="views-table-name">{row.name}</span>
                  <span className="views-table-tags">{row.tags}</span>
                  <span className="views-table-date">{row.start}</span>
                  <span className="views-table-date">{row.end}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Mirrors the app's Version History panel: the commit subject carries the
// machine label, then the source and relative time, then the change summary.
const versionRows = [
  { title: 'Update 1 timeline (ryans-macbook)', when: 'Timelines · 2 hours ago', detail: '+3 elements' },
  { title: 'Update 1 timeline (ryans-desktop)', when: 'Timelines · Yesterday', detail: '+1 element, -1 element' },
  { title: 'Update 15 timelines (ryans-desktop)', when: 'Timelines · Jul 21', detail: 'added' },
]

// The library right-click menu is the one place both features sit together, so
// it doubles as the hub: picking an item swaps the panel beside it.
function SyncPublishDemo() {
  const [active, setActive] = useState('versions')

  const menuItems = [
    { key: 'open', label: 'Open', icon: <><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6" /></> },
    { key: 'share', label: 'Share Viewer Link', icon: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" /></> },
    { key: 'versions', label: 'Version History', icon: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l3 2" /></> },
    { key: 'duplicate', label: 'Duplicate', icon: <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></> },
    { key: 'rename', label: 'Rename', icon: <><path d="M12 20h8" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></> },
    { key: 'move', label: 'Move to Folder', icon: <><path d="M4 20a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2z" /></> },
    { key: 'delete', label: 'Delete', icon: <><path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /></> },
  ]

  const interactive = new Set(['share', 'versions'])

  return (
    <div className="sync-demo">
      <div className="sync-demo-stage">
        <div className="sync-library">
          <div className="sync-library-card">
            <div className="sync-library-meta">
              <span className="sync-library-name">Ancient Greece</span>
              <span className="sync-library-sub">Edited yesterday</span>
            </div>
            <span className="sync-library-kebab" aria-hidden="true">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.4" /><circle cx="12" cy="12" r="1.4" /><circle cx="12" cy="19" r="1.4" /></svg>
            </span>
          </div>

          <ul className="sync-menu" role="list">
            {menuItems.map((item, i) => {
              const isInteractive = interactive.has(item.key)
              const classes = [
                'sync-menu-item',
                isInteractive ? 'is-interactive' : 'is-dim',
                active === item.key ? 'is-active' : '',
                i === 2 || i === 5 ? 'has-rule' : '',
              ]
                .filter(Boolean)
                .join(' ')

              const content = (
                <>
                  <svg viewBox="0 0 24 24" aria-hidden="true">{item.icon}</svg>
                  <span>{item.label}</span>
                </>
              )

              return (
                <li key={item.key} className={classes}>
                  {isInteractive ? (
                    <button type="button" onClick={() => setActive(item.key)}>
                      {content}
                    </button>
                  ) : (
                    <span aria-hidden="true">{content}</span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        {/* Both panels stay mounted and share one grid cell, so the card is
            always as tall as the taller of the two and switching never
            resizes it. The inactive one is hidden from AT and tab order. */}
        <div className="sync-result">
          <div
            className={`sync-result-share${active === 'share' ? '' : ' is-inactive'}`}
            aria-hidden={active !== 'share'}
          >
              <div className="sync-result-head">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg>
                <span>Link copied</span>
              </div>
              <code className="sync-result-url">timelines.studio/viewer/gh/you/timelines/ancient-greece.timeline</code>
              <p className="sync-result-note">
                Opens in any browser, images and notes included. No account needed.
              </p>
              <Link to="/viewer-landing" className="sync-result-link" tabIndex={active === 'share' ? 0 : -1}>
                Try the web viewer
                <span aria-hidden="true">→</span>
              </Link>
          </div>

          <div
            className={`sync-result-versions${active === 'versions' ? '' : ' is-inactive'}`}
            aria-hidden={active !== 'versions'}
          >
              <div className="sync-result-head">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>
                <span>Version History</span>
              </div>
              <span className="sync-version-subject">Ancient Greece</span>
              <ul className="sync-version-list">
                {versionRows.map((row) => (
                  <li key={row.title + row.when}>
                    <span className="sync-version-dot"></span>
                    <span className="sync-version-copy">
                      <span className="sync-version-title">{row.title}</span>
                      <span className="sync-version-meta">{row.when}</span>
                      <span className="sync-version-detail">{row.detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="sync-result-note">Restore any version as a copy. Nothing is overwritten.</p>
              <Link to="/wiki/Git-Sync" className="sync-result-link" tabIndex={active === 'versions' ? 0 : -1}>
                How Git Sync works
                <span aria-hidden="true">→</span>
              </Link>
          </div>
        </div>
      </div>
      <span className="sync-demo-hint">Pick an item to see what it does</span>
    </div>
  )
}

function MarketplaceThemeCard({ themeId, isActive = false, onSelect, name, meta, colors }) {
  const theme = themeId ? getThemeById(themeId) : null
  const displayName = theme?.name ?? name
  const displayMeta = theme ? `by ${theme.author} · ${theme.type}` : meta
  const displayAction = isActive ? 'Enabled' : 'Enable'
  const displayActive = isActive
  const fontFamily = theme?.font?.family
  const fontCssUrl = theme?.font?.cssUrl
  const previewColors = theme
    ? [
        theme.colors['text-primary'],
        theme.colors['ui-muted'],
        theme.colors['accent-color'],
        theme.colors['surface'],
        theme.colors['inset-bg'],
      ]
    : colors

  useEffect(() => {
    if (!fontCssUrl) return
    const linkId = `theme-card-font-${themeId}`
    if (document.getElementById(linkId)) return
    const link = document.createElement('link')
    link.id = linkId
    link.rel = 'stylesheet'
    link.href = fontCssUrl
    document.head.appendChild(link)
  }, [fontCssUrl, themeId])

  return (
    <div
      className="mp-card"
      onClick={() => {
        if (themeId && onSelect) onSelect(themeId)
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if ((event.key === 'Enter' || event.key === ' ') && themeId && onSelect) {
          event.preventDefault()
          onSelect(themeId)
        }
      }}
    >
      <div className="mp-card-preview">
        <div className="mp-card-swatches">
          {previewColors.map((color) => (
            <div key={color} style={{ background: color }}></div>
          ))}
        </div>
      </div>
      <div className="mp-card-body">
        <span className="mp-card-name" style={fontFamily ? { fontFamily: `"${fontFamily}", sans-serif` } : undefined}>{displayName}</span>
        <span className="mp-card-meta">{displayMeta}</span>
        <button type="button" className={`mp-card-action${displayActive ? ' is-active' : ''}`}>
          {displayActive ? (
            <svg className="mp-card-action-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m5 12 5 5L20 7" />
            </svg>
          ) : null}
          {displayAction}
        </button>
      </div>
    </div>
  )
}


export default Home
