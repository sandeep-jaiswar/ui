# @sandeep-jaiswar/ui

## 1.0.1

### Patch Changes

- 20b2813: Standardize component class names and improve naming consistency.

## 1.0.0

### Major Changes

- fb50bd4: Rewrote the library as a zero-runtime-dependency responsive design system.

  - New components: Button, Switch, Slider, SegmentedControl, NavigationBar, TabBar, TableView (TableSection, TableCell), SearchBar, ProgressView, ActivityIndicator, Stepper, PageControl, Alert.
  - Theming through design tokens: `ThemeProvider` and `createTheme` deep-merge overrides and expose them as CSS custom properties.
  - Import `@sandeep-jaiswar/ui/styles.css` once. Tailwind is no longer required.
  - The copy-paste CLI, registry and Histoire docs have been removed.
  - Client-side directive added for the Next.js App Router.

## 0.1.2

### Patch Changes

- 2a117cd: feat: add accordion component

## 0.1.1

### Patch Changes

- 38999b9: add button component

## 0.1.0

### Minor Changes

- Initial release of the zero-dependency UI component library!

  Features:

  - **Pure CSS Tokens**: A robust design system built strictly with CSS Custom Properties.
  - **21 Zero-Dependency Components**: Extracted all runtime dependencies like TailwindCSS to provide drop-in components that are completely framework agnostic.
  - **CLI Support**: Included `npx @sandeep-jaiswar/ui add <component>` CLI tool to copy and paste components natively into projects.
