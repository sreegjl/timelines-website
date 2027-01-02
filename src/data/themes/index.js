import darkTheme from './dark.json'
import lightTheme from './light.json'
import nebulaTheme from './nebula.json'
import parchmentV2Theme from './parchment_v2.json'

export const themeStorageKey = 'timelines-website-theme'
export const defaultThemeId = 'parchment_v2'

export const themeCatalog = [
  { id: 'parchment_v2', ...parchmentV2Theme },
  { id: 'nebula', ...nebulaTheme },
  { id: 'light', ...lightTheme },
  { id: 'dark', ...darkTheme },
]

export function getThemeById(themeId) {
  return themeCatalog.find((theme) => theme.id === themeId) ?? themeCatalog[0]
}

// The site's CSS variables for a theme, for the whole page or a single demo
export function themeVariables({ colors, font }) {
  return {
    '--color-bg': colors['app-bg'],
    '--color-bg-alt': colors['light-bg'],
    '--color-surface': colors.surface,
    '--color-card': colors['inset-bg'],
    '--color-border': colors['border-color'],
    '--color-ui-muted': colors['ui-muted'],
    '--color-surface-active': colors['surface-active'],
    '--color-text': colors['text-primary'],
    '--color-text-muted': colors['text-muted'],
    '--color-text-subtle': colors['text-subtle'],
    '--color-accent': colors['link-color'],
    '--color-accent-hover': `color-mix(in srgb, ${colors['link-color']} 88%, ${colors['text-primary']})`,
    '--color-accent-surface': colors['accent-color'],
    '--color-link': colors['link-color'],
    '--color-highlight': colors['highlight-color'],
    '--color-selection': colors['selection-color'],
    '--color-era-label': colors['era-label'],
    '--font-sans': font?.family
      ? `"${font.family}", system-ui, -apple-system, BlinkMacSystemFont, sans-serif`
      : "'Lexend', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    '--font-serif': font?.serifFamily ? `"${font.serifFamily}", serif` : "'Spectral', 'Georgia', serif",
  }
}

export function applyThemeToDocument(theme) {
  if (typeof document === 'undefined') return

  const root = document.documentElement
  const themeFontLinkId = 'timelines-theme-font'
  const existingThemeFontLink = document.getElementById(themeFontLinkId)

  Object.entries(themeVariables(theme)).forEach(([name, value]) => root.style.setProperty(name, value))
  root.setAttribute('data-theme-type', theme.type || 'light')

  if (theme?.font?.cssUrl) {
    if (existingThemeFontLink instanceof HTMLLinkElement) {
      if (existingThemeFontLink.href !== theme.font.cssUrl) {
        existingThemeFontLink.href = theme.font.cssUrl
      }
    } else {
      const link = document.createElement('link')
      link.id = themeFontLinkId
      link.rel = 'stylesheet'
      link.href = theme.font.cssUrl
      document.head.appendChild(link)
    }
  } else if (existingThemeFontLink) {
    existingThemeFontLink.remove()
  }

  const serifFontLinkId = 'timelines-theme-serif-font'
  const existingSerifFontLink = document.getElementById(serifFontLinkId)
  if (theme?.font?.serifCssUrl) {
    if (existingSerifFontLink instanceof HTMLLinkElement) {
      if (existingSerifFontLink.href !== theme.font.serifCssUrl) {
        existingSerifFontLink.href = theme.font.serifCssUrl
      }
    } else {
      const link = document.createElement('link')
      link.id = serifFontLinkId
      link.rel = 'stylesheet'
      link.href = theme.font.serifCssUrl
      document.head.appendChild(link)
    }
  } else if (existingSerifFontLink) {
    existingSerifFontLink.remove()
  }
}
