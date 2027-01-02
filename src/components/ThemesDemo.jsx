import { useState } from 'react'
import EditorDemo from './EditorDemo'
import ThemeDetailsDemo from './ThemeDetailsDemo'
import { getThemeById, themeCatalog, themeVariables } from '../data/themes'

// every color in a theme file except era-label, which the app overrides with a readable text color
const editable = [
  'app-bg', 'surface', 'surface-active', 'inset-bg', 'light-bg',
  'text-primary', 'text-muted', 'text-subtle', 'secondary-text', 'ui-muted',
  'accent-color', 'border-color', 'link-color', 'highlight-color', 'selection-color',
]

const isDark = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  return r * 0.299 + g * 0.587 + b * 0.114 < 128
}

// a theme file the app can import, named apart from the built-in one it started from
function downloadTheme({ id, name, font, colors }) {
  const theme = { name: `Custom ${name}`, type: isDark(colors['app-bg']) ? 'dark' : 'light', font, colors }
  const url = URL.createObjectURL(new Blob([`${JSON.stringify(theme, null, 2)}\n`], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `custom-${id.replaceAll('_', '-')}.json`
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function ThemesDemo() {
  const [active, setActive] = useState(themeCatalog[0].id)
  // changed colors by theme id, so switching themes doesn't lose them
  const [edits, setEdits] = useState({})
  const theme = getThemeById(active)
  const colors = { ...theme.colors, ...edits[active] }

  const setColor = (key, value) => setEdits({ ...edits, [active]: { ...edits[active], [key]: value } })

  return (
    <div className="themes-demo">
      {theme.font?.cssUrl && <link rel="stylesheet" href={theme.font.cssUrl} />}
      <div className="live-demo">
        <div className="demo-tabs" role="group" aria-label="Theme">
          {themeCatalog.map(({ id, name }) => (
            <button key={id} type="button" className={active === id ? 'is-active' : ''}
              aria-pressed={active === id} onClick={() => setActive(id)}>{name}</button>
          ))}
        </div>
        <div className="theme-colors" role="group" aria-label="Theme colors">
          {editable.map((key) => (
            <label key={key}>
              <input type="color" value={colors[key]} onChange={(e) => setColor(key, e.target.value)} />
              {key}
            </label>
          ))}
        </div>
        <div className="theme-actions">
          <button type="button" disabled={!edits[active]} onClick={() => setEdits({ ...edits, [active]: undefined })}>Reset</button>
          <button type="button" className="is-primary" onClick={() => downloadTheme({ ...theme, colors })}>Download Theme</button>
        </div>
      </div>
      <div className="editor-demo" style={themeVariables({ ...theme, colors })} inert>
        <EditorDemo />
        <ThemeDetailsDemo colors={colors} />
      </div>
    </div>
  )
}
