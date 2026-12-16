# @sandeep-jaiswar/ui

## 0.1.3

### Patch Changes

- Alert: trap Tab focus inside the dialog, make the rest of the page `inert` and lock body scroll while open, and restore focus to the trigger on close.
- SearchBar: the clear (x) button no longer blurs the input, which previously unmounted Cancel and dropped the click. It now keeps focus in the field. Cancel now also blurs the input.
- Button: add `:active` pressed styles for every variant (filled, bordered, plain and destructive), so mouse, touch and keyboard presses get feedback. Destructive also gets a hover state.
- PageControl: interactive dots keep their 7px look but now have a 44px-tall tap target.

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
