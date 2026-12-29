import type { Theme } from '@/stores/theme'
import {
  applyTheme,
  getTheme,
  isTheme,
  setTheme,
  STORAGE_KEY,

  toggleTheme,
} from '@/stores/theme'

/**
 * Reflects the active preference in every select and segmented control.
 *
 * @param theme - Currently active preference.
 */
function syncControls(theme: Theme): void {
  document
    .querySelectorAll<HTMLSelectElement>('select[data-theme-select]')
    .forEach(select => (select.value = theme))

  document
    .querySelectorAll<HTMLElement>('[data-theme-value]')
    .forEach(button =>
      button.setAttribute('aria-pressed', String(button.dataset.themeValue === theme)))
}

/**
 * Handles clicks on toggle and segmented buttons.
 *
 * @param event - Delegated click event.
 */
function handleClick(event: MouseEvent): void {
  const button = (event.target as Element).closest<HTMLElement>(
    '[data-theme-toggle], [data-theme-value]',
  )
  if (!button)
    return

  if (button.hasAttribute('data-theme-toggle'))
    toggleTheme()
  else if (isTheme(button.dataset.themeValue))
    setTheme(button.dataset.themeValue)
}

/**
 * Handles selection changes on theme select menus.
 *
 * @param event - Delegated change event.
 */
function handleChange(event: Event): void {
  const select = event.target as HTMLSelectElement
  if (select.matches('[data-theme-select]') && isTheme(select.value)) {
    setTheme(select.value)
  }
}

document.addEventListener('click', handleClick)
document.addEventListener('change', handleChange)
document.addEventListener('themechange', event =>
  syncControls((event as CustomEvent<Theme>).detail))

// Re-apply after Astro view transitions replace the document.
document.addEventListener('astro:after-swap', () => applyTheme())

// Follow OS changes only while the preference is `system`.
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
  if (getTheme() === 'system')
    applyTheme('system')
})

// Keep other open tabs in sync.
window.addEventListener('storage', (event) => {
  if (event.key === STORAGE_KEY)
    applyTheme()
})

applyTheme()
