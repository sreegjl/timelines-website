import { useState } from 'react'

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

export default function SpreadsheetDemo() {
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
