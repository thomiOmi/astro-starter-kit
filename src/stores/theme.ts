/** All supported theme preferences. */
export const THEMES = ['light', 'dark', 'system'] as const

/** A user's theme preference. `system` follows the OS setting. */
export type Theme = (typeof THEMES)[number]

/** `localStorage` key that holds the preference. */
export const STORAGE_KEY = 'theme'

/**
 * Checks whether a value is a supported theme.
 *
 * @param value - Any value, e.g. from storage or a DOM attribute.
 * @returns `true` if the value is a valid {@link Theme}.
 */
export function isTheme(value: unknown): value is Theme {
  return THEMES.includes(value as Theme)
}

/**
 * Reads the stored theme preference.
 *
 * @returns The stored theme, or `system` if it is missing, invalid,
 * or storage is unavailable.
 */
export function getTheme(): Theme {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    if (isTheme(value))
      return value
  }
  catch {
    // Storage can be blocked by browser privacy settings.
  }
  return 'system'
}

/**
 * Applies a theme to the document and emits a `themechange` event.
 * Does not persist the value.
 *
 * @param theme - Theme to apply. Defaults to the stored preference.
 * @fires document#themechange
 */
export function applyTheme(theme: Theme = getTheme()): void {
  const root = document.documentElement
  const dark
    = theme === 'dark'
      || (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)

  // Disable transitions while the theme changes to avoid flicker.
  root.setAttribute('data-theme-switching', '')
  root.classList.toggle('dark', dark)
  root.style.colorScheme = dark ? 'dark' : 'light'
  document.dispatchEvent(new CustomEvent<Theme>('themechange', { detail: theme }))

  requestAnimationFrame(() => {
    requestAnimationFrame(() => root.removeAttribute('data-theme-switching'))
  })
}

/**
 * Persists a theme preference and applies it.
 *
 * @param theme - Theme selected by the user.
 */
export function setTheme(theme: Theme): void {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  }
  catch {
    // The theme still applies to the current page.
  }
  applyTheme(theme)
}

/**
 * Switches between light and dark based on what is currently visible.
 * This replaces a `system` preference with an explicit one.
 */
export function toggleTheme(): void {
  const isDark = document.documentElement.classList.contains('dark')
  setTheme(isDark ? 'light' : 'dark')
}
