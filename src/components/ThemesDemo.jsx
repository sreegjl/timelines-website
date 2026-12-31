import { useState } from 'react'
import SpansCanvas from './SpansCanvas'
import { themeCatalog } from '../data/themes'

export default function ThemesDemo() {
  const [active, setActive] = useState(themeCatalog[0].id)
  const { colors } = themeCatalog.find((theme) => theme.id === active)
  // Sets the site's own colour variables on the demo alone
  const style = {
    '--color-surface': colors.surface,
    '--color-surface-active': colors['surface-active'],
    '--color-border': colors['border-color'],
    '--color-ui-muted': colors['ui-muted'],
    '--color-text': colors['text-primary'],
    background: colors['app-bg'],
  }
  return (
    <div className="live-demo" style={style}>
      <div className="demo-tabs" role="group" aria-label="Theme">
        {themeCatalog.map((theme) => (
          <button key={theme.id} type="button" className={active === theme.id ? 'is-active' : ''}
            aria-pressed={active === theme.id} onClick={() => setActive(theme.id)}>{theme.name}</button>
        ))}
      </div>
      <SpansCanvas />
    </div>
  )
}
