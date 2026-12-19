# @sandeep-jaiswar/ui

A zero-runtime-dependency React design system for building polished, responsive interfaces on the web. It is themeable through CSS custom properties, works with any React app and with Next.js, and ships as plain ES modules plus one stylesheet.

- **Zero runtime dependencies.** React and React DOM are peers. No icon packs, no CSS-in-JS runtime, no Tailwind.
- **Configurable.** Every visual value is a design token. Override them globally, per subtree, or with a stylesheet.
- **Pluggable.** Components accept `className`, `style`, and all native props, and forward refs.
- **Accessible.** Native elements, ARIA roles where needed, keyboard support, focus management, reduced-motion support.
- **Next.js ready.** The bundle is marked `"use client"` for the App Router.

> **Scope note.** The default tokens provide a compact mobile-oriented palette (tint `#007aff`, grouped background `#efeff4`, system font stack, 44 px touch targets, and so on). Pixel-level measurements are approximations; adjust the tokens to match a specific reference kit.

## Installation

```bash
npm install @sandeep-jaiswar/ui
```

Import the stylesheet once, at your application root:

```tsx
import "@sandeep-jaiswar/ui/styles.css"
```

## Quick start

```tsx
import { useState } from "react"
import { ThemeProvider, NavigationBar, TableView, TableSection, TableCell, Switch } from "@sandeep-jaiswar/ui"

export function SettingsScreen() {
  const [wifi, setWifi] = useState(true)

  return (
    <ThemeProvider>
      <NavigationBar title="Settings" headingLevel={1} />
      <TableView>
        <TableSection header="Network" footer="Turn Wi-Fi off to use cellular data only.">
          <TableCell title="Wi-Fi" detail={wifi ? "On" : "Off"} accessory="disclosure" onPress={() => {}} />
          <TableCell title="Airplane mode" detail={<Switch aria-label="Airplane mode" />} />
        </TableSection>
      </TableView>
    </ThemeProvider>
  )
}
```

## Next.js (App Router)

```tsx
// * app/layout.tsx
import "@sandeep-jaiswar/ui/styles.css"
import { ThemeProvider } from "@sandeep-jaiswar/ui"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider theme={{ color: { tint: "#34c759" } }}>{children}</ThemeProvider>
      </body>
    </html>
  )
}
```

Components are client components. Import them from a client module, or rely on the directive that the bundle already includes.

## Theming

Tokens live in `src/core/theme.ts`. They are emitted as CSS variables with the `--ui-` prefix, flattened and kebab-cased:

| Token path    | CSS variable        |
| ------------- | ------------------- |
| `color.tint`  | `--ui-color-tint`   |
| `font.family` | `--ui-font-family`  |
| `size.navBar` | `--ui-size-nav-bar` |
| `radius.md`   | `--ui-radius-md`    |

You can theme the library in three ways.

**1. A `ThemeProvider`, which is the React-friendly option**

```tsx
<ThemeProvider
  colorScheme="light"
  theme={{ color: { tint: "#0058BC", destructive: "#BA1A1A" }, radius: { md: "10px" } }}
>
  <App />
</ThemeProvider>
```

Providers nest, and accept `colorScheme="dark"` or `preset="classic"` (`"light"` | `"dark"` | `"classic"`).

**2. CSS variables, with no JavaScript**

```css
.dark-section {
  --ui-color-background: #000000;
  --ui-color-surface: #1c1c1e;
  --ui-color-text: #ffffff;
}
```

**3. Programmatic tokens**

```ts
import { createTheme, themeToCssVariables } from "@sandeep-jaiswar/ui"

const brand = createTheme({ color: { tint: "#5856d6" } })
const cssVariables = themeToCssVariables(brand) // * apply to any element, for example with a custom renderer
```

## Components

| Component                                | Purpose                     | Notes                                                                                                                                                    |
| ---------------------------------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Button`                                 | Calls to action             | `variant`: `filled`, `bordered`, `plain`, `destructive`; `size`: `sm`, `md`, `lg`; `shape`: `default`, `pill`; `loading`, `leadingIcon`, `trailingIcon`. |
| `Switch`                                 | On/off toggle               | `role="switch"`. Controlled or uncontrolled.                                                                                                             |
| `Slider`                                 | Continuous value            | Native range input with themed track.                                                                                                                    |
| `Stepper`                                | Small integer adjustments   | Clamped to `min`/`max`.                                                                                                                                  |
| `SegmentedControl`                       | Mutually exclusive segments | Arrow-key navigation.                                                                                                                                    |
| `Toolbar`, `ToolbarItem`                 | Bottom/top action bar       | 44px bar with evenly spaced tinted or destructive actions.                                                                                               |
| `TextField`                              | Form input                  | Inline or stacked label, clear button, helper/error state (`aria-invalid`).                                                                              |
| `Select`                                 | Compact form selector       | Native select semantics with themed styling and `onValueChange`.                                                                                         |
| `ColorPicker`                            | Color input                 | Labeled theme/token color input with `onValueChange`.                                                                                                     |
| `Picker`                                 | Wheel-style selector        | Hairline selection band with keyboard navigation (`role="listbox"`).                                                                                     |
| `NavigationBar`                          | Top bar                     | Back button, leading and trailing slots, heading level.                                                                                                  |
| `TabBar`                                 | Bottom tabs                 | `aria-current` on the active tab, badge counts.                                                                                                          |
| `TableView`, `TableSection`, `TableCell` | Grouped lists               | `variant`: `full`, `inset`, `plain`; `subtitle`, `badge`, `iconBackground`, `accessory`.                                                                 |
| `SearchBar`                              | Search field                | Clear button and Cancel while focused.                                                                                                                   |
| `Avatar`                                 | User avatar                 | Image or derived initials, `size`, `shape`, semantic `status` dot.                                                                                       |
| `Badge`                                  | Status & count pills        | `tone`: `tint`, `destructive`, `success`, `warning`, `neutral`; `solid`, `subtle`, `outline`, `dot`.                                                     |
| `Accordion`                              | Progressive disclosure      | Expandable panel with `aria-expanded` and `role="region"`.                                                                                               |
| `ProgressView`                           | Progress bar                | Determinate with `value` (0–1), otherwise indeterminate.                                                                                                 |
| `ActivityIndicator`                      | Spinner                     | Announces its `label` to assistive tech.                                                                                                                 |
| `PageControl`                            | Page dots                   | Optionally navigable.                                                                                                                                    |
| `Alert`                                  | Modal alert                 | Portal, focus trap, Escape to dismiss, actions with styles.                                                                                              |
| `ActionSheet`                            | Bottom action sheet         | Portal or inline, grouped choices, separated cancel action.                                                                                              |
| `ModalSheet`                             | Page-sheet modal            | Portal or inline, built-in `Cancel / Title / Done` header and footer slot.                                                                               |
| `NotificationBanner`                     | Feedback banner             | Inline or portal toast, semantic `tone`, auto-dismiss, optional action.                                                                                  |
| `HUD`                                    | Status overlay              | Translucent overlay with check, error, spinner, or custom icon.                                                                                          |
| `Popover`                                | Context menu / overlay      | Triggered menu (`role="menu"`) with shortcuts or custom content.                                                                                         |
| `EmptyState`                             | Zero-data placeholder       | Icon, title, description, primary and secondary actions.                                                                                                 |

Each component's props are documented in its TypeScript signature, and the JSDoc is shown in editors.

## Principles

- **SOLID.** Each component does one job. Shared behaviour (controlled/uncontrolled state, keyboard handling, portals) lives in `src/core` and is reused, not copied. Components depend on the theme abstraction (`useTheme`, CSS variables), not on each other's internals. Components are open for extension through props and class names and closed for modification.
- **DRY.** The token file is the only place values are defined. The stylesheet is generated from it. Hooks and helpers are shared.
- **Lightweight.** No runtime dependencies. Styles are one static file. The JavaScript is tree-shakeable.

## Development

```bash
npm install
npm test            # * unit tests (Vitest + Testing Library, jsdom)
npm run typecheck
npm run lint
npm run format:check
npm run build       # * dist/index.{js,cjs,d.ts} and dist/styles.css
```

Project layout:

```
src/
  core/           theme tokens, ThemeProvider, shared hooks and helpers
  components/     one folder per component: .tsx, .css, .test.tsx
  styles/         base layer shared by all components
scripts/
  postbuild.mjs   adds "use client", generates dist/styles.css from the tokens
```

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the workflow, the definition of done for a new component, and release steps.

## Browser support

Evergreen browsers (last two versions). The stylesheet uses CSS custom properties, `color-mix()`, and `:focus-visible`.

## License

MIT. See [LICENSE](./LICENSE).
