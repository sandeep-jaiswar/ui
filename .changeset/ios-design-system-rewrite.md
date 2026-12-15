---
"@sandeep-jaiswar/ui": major
---

Rewrote the library as a zero-runtime-dependency iOS 8 (iPhone 6 era) design system.

- New components: Button, Switch, Slider, SegmentedControl, NavigationBar, TabBar, TableView (TableSection, TableCell), SearchBar, ProgressView, ActivityIndicator, Stepper, PageControl, Alert.
- Theming through design tokens: `ThemeProvider` and `createTheme` deep-merge overrides and expose them as CSS custom properties.
- Import `@sandeep-jaiswar/ui/styles.css` once. Tailwind is no longer required.
- The copy-paste CLI, registry and Histoire docs have been removed.
- Client-side directive added for the Next.js App Router.
