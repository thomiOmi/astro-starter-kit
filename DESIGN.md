# Design System

Stack: Astro, Tailwind CSS v4, astro-icon (Lucide).

## Principles

1. **Semantic over raw.** Use `bg-primary`, not `bg-indigo-600`.
2. **One source of truth.** Tokens live in `src/styles/tokens.css`.
3. **Add tokens on demand.** Create one only when a value repeats and carries a design decision.
4. **Accessible by default.** Target WCAG 2.2 AA.

## Color

Values reference the default Tailwind palette. Components switch themes through tokens, so they should not need `dark:` color classes.

### Neutrals

| Token                                        | Use                                     |
| -------------------------------------------- | --------------------------------------- |
| `background`                                 | Page background                         |
| `foreground`                                 | Default text                            |
| `surface`, `surface-hover`, `surface-active` | Cards, panels, neutral controls         |
| `overlay`                                    | Dialogs, popovers, dropdowns            |
| `scrim`                                      | Backdrop behind dialogs                 |
| `muted-foreground`                           | Secondary text                          |
| `border`                                     | Decorative dividers                     |
| `input`                                      | Form control and outline button borders |
| `ring`                                       | Focus indicator                         |

### Intents

| Token     | Base hue | Use                                      |
| --------- | -------- | ---------------------------------------- |
| `primary` | Indigo   | Main action, one per view where possible |
| `accent`  | Fuchsia  | Small highlights, such as a "New" badge  |
| `danger`  | Red      | Destructive actions, errors              |
| `success` | Green    | Confirmation                             |
| `warning` | Amber    | Caution                                  |
| `info`    | Sky      | Neutral notices                          |

### Naming

| Pattern                             | Meaning                                |
| ----------------------------------- | -------------------------------------- |
| `{intent}`                          | Solid background                       |
| `{intent}-foreground`               | Text and icons on the solid background |
| `{intent}-hover`, `{intent}-active` | Interaction states                     |
| `{intent}-subtle`                   | Soft background                        |
| `{intent}-subtle-foreground`        | Text on the soft background            |

Rules:

- Always pair a background with its matching foreground.
- Do not use `text-warning` on light backgrounds.
- Do not rely on color alone to convey status. Add text or an icon.

## Typography

| Token                                | Font           | Use                           |
| ------------------------------------ | -------------- | ----------------------------- |
| `font-primary` (default `font-sans`) | Inter          | Body text, UI, `h4` and below |
| `font-secondary`                     | Space Grotesk  | `h1` to `h3`                  |
| `font-mono`                          | JetBrains Mono | Code                          |

| Style          | Size  | Line height | Weight |
| -------------- | ----- | ----------- | ------ |
| `text-display` | `5xl` | 1.1         | 700    |
| `text-heading` | `3xl` | 1.2         | 700    |
| `text-title`   | `xl`  | 1.4         | 600    |

Use default Tailwind sizes for body and supporting text.

## Spacing and Layout

Use the default Tailwind spacing scale and breakpoints. Design mobile first.

## Shape

| Token             | Value       | Use                      |
| ----------------- | ----------- | ------------------------ |
| `rounded-control` | `radius-lg` | Buttons, inputs, selects |
| `rounded-card`    | `radius-xl` | Cards, dialogs           |

Use `rounded-full` for pills and avatars.

## Elevation

There are no custom shadow tokens yet. Use `shadow-sm` for cards and `shadow-xl` for dropdowns and dialogs. In dark mode, separate layers with `border` or `bg-overlay`. Introduce tokens once these patterns repeat across UI components.

## Layering

| Utility      | z-index |
| ------------ | ------- |
| `z-dropdown` | 100     |
| `z-modal`    | 200     |
| `z-toast`    | 300     |

## Motion

Default transition: 200ms, `ease-out`. Apply `motion-safe:` to non-essential animation.

## Theming

- Preferences: `light`, `dark`, `system`.
- Storage key: `theme`.
- Dark mode is applied with the `.dark` class on `<html>`.
- Place `<ThemeScript />` in `<head>` to prevent a flash of the wrong theme.
- Use `<ThemeSwitcher variant="toggle | select | segmented" />`.

## Components

- UI primitives live in `src/components/ui/` and must use semantic tokens.
- One-off layouts may use default Tailwind scales.
- Every interactive element needs hover, focus-visible, and disabled states.
- Icon-only controls need an accessible name.
- Use `<button>` for actions and `<a>` for navigation.

### Button

| Prop      | Values                                                       | Default   |
| --------- | ------------------------------------------------------------ | --------- |
| `variant` | `primary`, `accent`, `danger`, `success`, `outline`, `ghost` | `primary` |
| `size`    | `sm`, `md`, `lg`                                             | `md`      |
| `loading` | `boolean`                                                    | `false`   |

## Before Merging

- [ ] No raw palette colors in UI components
- [ ] Checked in light and dark mode
- [ ] Contrast measured: 4.5:1 for text, 3:1 for large text and control boundaries
- [ ] Keyboard navigation and focus indicator work
