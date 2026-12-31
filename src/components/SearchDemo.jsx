import { useState } from 'react'

const elements = [
  { type: 'era', title: 'Classical Period', start: -480, end: -323, tags: ['culture'] },
  { type: 'span', title: 'Delian League', start: -478, end: -404, tags: ['politics'] },
  { type: 'span', title: 'Peloponnesian War', start: -431, end: -404, tags: ['war'] },
  { type: 'event', title: 'Battle of Marathon', start: -490, tags: ['war'] },
  { type: 'event', title: 'Parthenon Completed', start: -432, tags: ['culture'] },
  { type: 'event', title: 'Trial of Socrates', start: -399, tags: ['philosophy'] },
  { type: 'event', title: 'Battle of Chaeronea', start: -338, tags: ['war'] },
]

const queries = {
  '#war': (el) => el.tags.includes('war'),
  'is:event': (el) => el.type === 'event',
  'is:event #war > -400': (el) => el.type === 'event' && el.tags.includes('war') && el.start > -400,
  '~#war': (el) => !el.tags.includes('war'),
}

const dates = ({ start, end }) => (end ? `${-start} – ${-end} BCE` : `${-start} BCE`)

export default function SearchDemo() {
  const [query, setQuery] = useState('#war')
  const results = query ? elements.filter(queries[query]) : elements

  return (
    <div className="live-demo search-demo">
      <div className="demo-tabs" role="group" aria-label="Example searches">
        {Object.keys(queries).map((q) => (
          <button key={q} type="button" className={query === q ? 'is-active' : ''}
            aria-pressed={query === q} onClick={() => setQuery(query === q ? '' : q)}>{q}</button>
        ))}
      </div>
      <div className="search-demo-field">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        {query || <span>Search spans, events, eras...</span>}
      </div>
      <ul className="search-demo-list" aria-live="polite">
        {results.map((el) => (
          <li key={el.title}>
            <span className={`search-demo-type is-${el.type}`} aria-hidden="true" />
            <span className="search-demo-title">{el.title}</span>
            <span className="search-demo-tag">#{el.tags[0]}</span>
            <span className="search-demo-date">{dates(el)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
