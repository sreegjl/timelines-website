import { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { wikiPath } from '../data/wikiPages'
import { searchWiki, splitMatches } from '../data/wikiSearch'

const Highlight = ({ text, query }) =>
  splitMatches(text, query).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))

// Shows its children until something is typed, then the results in their place
function WikiSearch({ children }) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const listId = useId()
  const navigate = useNavigate()

  const searched = useDeferredValue(query.trim())
  const results = useMemo(() => searchWiki(searched), [searched])
  const isSearching = query.trim() !== ''

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.target.closest?.('input, textarea, select, [contenteditable]')) return
      // The sidebar and mobile copies are both mounted, and only one is visible
      if (!inputRef.current?.getClientRects().length) return
      e.preventDefault()
      inputRef.current.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const clear = () => {
    setQuery('')
    setActiveIndex(0)
  }

  const move = (step) => {
    if (!results.length) return
    const next = (activeIndex + step + results.length) % results.length
    setActiveIndex(next)
    listRef.current?.children[next]?.scrollIntoView({ block: 'nearest' })
  }

  const handleKeyDown = (e) => {
    if (e.nativeEvent.isComposing) return
    if (e.key === 'Escape') {
      if (query) clear()
      else inputRef.current.blur()
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      move(e.key === 'ArrowDown' ? 1 : -1)
    } else if (e.key === 'Enter' && results[activeIndex]) {
      const { slug, id } = results[activeIndex]
      navigate(wikiPath(slug, id))
      clear()
      inputRef.current.blur()
    }
  }

  return (
    <div className="wiki-search">
      <div className="wiki-search-box">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setActiveIndex(0)
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search"
          title="Press / to search"
          aria-label="Search the wiki"
          role="combobox"
          aria-expanded={isSearching && results.length > 0}
          aria-controls={listId}
          aria-activedescendant={isSearching && results.length > 0 ? `${listId}-${activeIndex}` : undefined}
          autoComplete="off"
          spellCheck="false"
        />
        {isSearching && (
          <button type="button" onClick={() => { clear(); inputRef.current.focus() }} aria-label="Clear search">&times;</button>
        )}
      </div>
      {!isSearching && children}
      {isSearching && results.length > 0 && (
        <div className="wiki-search-results" id={listId} role="listbox" aria-label="Search results" ref={listRef}>
          {results.map((result, i) => (
            <Link
              key={`${result.slug}#${result.id}`}
              id={`${listId}-${i}`}
              to={wikiPath(result.slug, result.id)}
              role="option"
              aria-selected={i === activeIndex}
              tabIndex={-1}
              className={`wiki-search-result${i === activeIndex ? ' active' : ''}`}
              onMouseMove={() => setActiveIndex(i)}
              onClick={(e) => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey) clear() }}
            >
              {result.heading && <span className="wiki-search-page">{result.page}</span>}
              <span className="wiki-search-title"><Highlight text={result.title} query={searched} /></span>
              {result.snippet && (
                <span className="wiki-search-snippet"><Highlight text={result.snippet} query={searched} /></span>
              )}
            </Link>
          ))}
        </div>
      )}
      {isSearching && searched && results.length === 0 && (
        <p className="wiki-search-empty" role="status">No results</p>
      )}
    </div>
  )
}

export default WikiSearch
