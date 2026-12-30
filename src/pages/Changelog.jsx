import usePageMeta from '../hooks/usePageMeta'

function Changelog() {
  usePageMeta({
    title: 'Changelog',
    description: 'See what\'s new in each release of Timelines.',
  })
  const releases = [
    {
      version: '0.10.0-alpha.1',
      date: 'December 29, 2026',
      changes: [
        'Custom properties for characters, locations, books, and more, each with its own tab, icon, and fields',
        'Nested groups that can fit their events, cover a custom range, or collapse to a slim bar',
        'Notes, wiki pages, and sources on groups and tags, plus renaming a tag everywhere at once',
        'Spans with multiple parents, labels beside short spans, and curved connection lines',
        'Faster opening, scrolling, and zooming on large timelines, and more text that can be translated',
        'Fixed new era dates, group bands disappearing after a reload, and out-of-range map coordinates',
      ],
      solid: true,
    },
    {
      version: '0.9.0-alpha.2',
      date: 'December 19, 2026',
      changes: [
        'Arrows connecting events, plus route legs on the map that can be bent into custom paths',
        'Time Since setting that shows how long ago each event happened, counted from today',
        'Spans that extend across gaps and merge into several spans, and multi-select editing in the spreadsheet',
        'Pasting dates and coordinates in any unambiguous format, and wiki links that name untitled elements',
        'Horizontal scaling moved to Alt+Scroll, with an option to make Ctrl+Scroll and pinch stretch time instead',
        'Dutch and French translations, translation updates between releases, and a separate Intel Mac download',
      ],
      solid: false,
    },
    {
      version: '0.9.0-alpha.1',
      date: 'November 15, 2026',
      changes: [
        'Calendar view with month and year layouts, and a view switcher for timeline, map, spreadsheet, and calendar',
        '3D globe map with auto-rotate, plus map routes connecting located elements in date order',
        'Connections that link elements to other timelines, with a back button to return',
        'Search inside notes, playback speed, reverse and loop, and custom font sizes per event and span',
        'No Year Zero setting, reorganized project settings, and a choice of where timelines are saved',
        'Brazilian Portuguese translation, and fixes for PNG export clipping and Git Sync folder changes',
      ],
      solid: true,
    },
    {
      version: '0.8.0-alpha.1',
      date: 'October 12, 2026',
      changes: [
        'Live preview note editor that shows formatting as you type, with a source mode for plain markdown',
        'Translation support, CSV import with column mapping, and time of day on dates',
        'Horizontal timeline scaling, map coordinate picking, and converting events to spans and back',
        'Compact right panel with optional properties, favorite colors, and comma-separated tags',
        'Sharper PNG and video exports at exact sizes, with a timeline scale slider and save dialog',
        'Fixed thumbnails in exports and the color picker not saving pasted hex values',
      ],
      solid: true,
    },
    {
      version: '0.7.0-alpha.2',
      date: 'August 9, 2026',
      changes: [
        'Approximate date markers and calculated duration labels, with customizable prefixes and units',
        'Span family focus from the context menu, Shift+click, or a long press in the web viewer',
        'Built-in color picker for elements, tags, groups, and timeline breaks',
        'Library element counts and expanded sorting, plus faster thumbnails that can be disabled',
        'Improved tag filtering, export feedback, modal navigation, and new-element focus',
        'Fixed early dates, group layout, theme loading, and inconsistent date fields',
      ],
      solid: false,
    },
    {
      version: '0.7.0-alpha.1',
      date: 'July 26, 2026',
      changes: [
        'Git sync across devices through your own GitHub repo, with version history and viewer share links',
        'Redesigned homepage and library layout, with timeline thumbnails',
        'Dynamic dates that re-resolve to the present, plus an optional today marker',
        'Selectable date formats (MM/DD/YYYY, DD/MM/YYYY, YYYY-MM-DD)',
        'Fuzzy era boundaries, group labels on the timeline, unified tag filtering',
        'Faster large timelines and fixed settings being reverted on save',
      ],
      solid: true,
    },
    {
      version: '0.6.0-alpha.2',
      date: 'July 5, 2026',
      changes: [
        'Web viewer for .timeline files, including GitHub-hosted share links',
        'Packaged .timeline exports with linked images and notes included',
        'Touch pan and pinch-zoom controls',
        'Spreadsheet sorting, bulk editing, and a richer chip-based filter menu',
        'Drag-and-drop timeline import, custom install folders, faster marketplace bulk actions',
        'Fixed rename/save data loss cases and web viewer panel overlap',
      ],
      solid: false,
    },
    {
      version: '0.6.0-alpha.1',
      date: 'June 30, 2026',
      changes: [
        'Spreadsheet view for editing elements in bulk, with CSV export',
        'Advanced filter syntax across sidebar, spreadsheet, and Ctrl+F search',
        'Groups below the timeline line, with drag-to-reorder',
        'Logarithmic scaling and span descriptions',
        'Marketplace redesign, adjustable event size and font sliders',
        'Fixed event spacing, grid line height, and custom asset paths',
      ],
      solid: true,
    },
    {
      version: '0.5.0-alpha.3',
      date: 'June 15, 2026',
      changes: [
        'Reworked theme color variables (renamed keys, added theme type/collection metadata)',
        'Event overlap issue resolved when thumbnails enabled',
      ],
      solid: false,
    },
    {
      version: '0.5.0-alpha.2',
      date: 'June 2, 2026',
      changes: [
        'Web image URLs as event thumbnails',
        'Portable asset paths, enhanced video in notes',
        'Fixed thumbnail drag-and-drop, overlapping thumbnails',
      ],
      solid: false,
    },
    {
      version: '0.5.0-alpha.1',
      date: 'June 1, 2026',
      changes: [
        'Image thumbnails for events',
        'Source citations with links',
        'Customizable event colors, video embeds in notes',
      ],
      solid: true,
    },
    {
      version: '0.4.0-alpha.4',
      date: 'May 15, 2026',
      changes: [
        'Notes reorganized into a .notes folder',
        'Fixed timeline creation in subfolders and search',
      ],
      solid: false,
    },
    {
      version: '0.4.0-alpha.3',
      date: 'May 13, 2026',
      changes: [
        'Folder and sub-folder support on the homepage',
        'New Parchment v2 theme',
        'Homepage sorting, event group inheritance',
      ],
      solid: false,
    },
    {
      version: '0.4.0-alpha.2',
      date: 'April 28, 2026',
      changes: [
        'Tick density controls for year label spacing',
        'Full MediaWiki support, calendar input, OSM attribution',
        'Grouping customization for eras and spans',
      ],
      solid: false,
    },
    {
      version: '0.4.0-alpha.1',
      date: 'April 20, 2026',
      changes: [
        'Add coordinates to elements and the seem in map view',
        'Smoother zoom and pan with momentum/inertia effects',
      ],
      solid: true,
    },
    {
      version: '0.3.0-alpha.1',
      date: 'April 12, 2026',
      changes: [
        'Groups events and spans',
        'Search overlay for quick element discovery',
        'Video export, customizable keyboard shortcuts, Wikipedia integration',
      ],
      solid: true,
    },
    {
      version: '0.2.0-alpha.1',
      date: 'February 10, 2026',
      changes: [
        'Link Existing .md Notes',
        'Improved .png Export',
      ],
      solid: true,
    },
    {
      version: '0.1.0-alpha.1',
      date: 'February 7, 2026',
      changes: [
        'Add events, eras, and spans.',
        'Custom theme/font support',
      ],
      solid: true,
    },
    {
      version: 'First Push',
      date: 'November 9, 2025',
      solid: false,
    },
  ]

  return (
    <div className="page changelog">
      <h1 className="page-title">Changelog</h1>
      <p className="page-subtitle">See what&apos;s new in each release.</p>

      <div className="changelog-list">
        {releases.map((release) => (
          <div key={release.version} className={`changelog-entry${release.solid ? ' solid' : ''}`}>
            {/^\d/.test(release.version) && (
              <a className="changelog-link" href={`https://github.com/sreegjl/timelines/releases/tag/v${release.version}`} target="_blank" rel="noopener noreferrer" aria-label="View release on GitHub">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5" /><path d="M10 14 19 5" /><path d="M19 14v5h-14v-14h5" /></svg>
              </a>
            )}
            <div className="changelog-header">
              <h2>{/^\d/.test(release.version) ? 'v' : ''}{release.version}</h2>
              <span className="changelog-date">{release.date}</span>
            </div>
            {release.changes && (
              <div className="changelog-body">
                <ul>
                  {release.changes.map((change, i) => (
                    <li key={i}>{change}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="survey-callout">
        <p>Help shape the future of Timelines. Takes under 2 minutes.</p>
        <a href="https://forms.gle/uaz1rn4JJ6BEfaEw7" className="btn btn-primary survey-callout-btn" target="_blank" rel="noopener noreferrer">
          Take the Survey <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </div>
  )
}

export default Changelog
