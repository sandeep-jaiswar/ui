import { addons } from "storybook/manager-api"
import { create } from "storybook/theming/create"

// Theme notes:
// - Manager UI cannot directly reuse Tailwind classes from preview.
// - We keep a minimal palette aligned with the library's Button defaults.

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "Sandeep UI",
    brandImage: "/logo.webp",
    brandUrl: "https://github.com/sandeep-jaiswar/ui",
    brandTarget: "_blank",

    // Palette aligned with Tailwind's common defaults used in components.
    colorPrimary: "#1d4ed8", // blue-700, readable on the toolbar surface
    colorSecondary: "#111827", // gray-900

    // App chrome
    appBg: "#f8fafc",
    appContentBg: "#ffffff",
    appPreviewBg: "#ffffff",
    appBorderColor: "#e5e7eb", // gray-200
    appBorderRadius: 8,

    // Typography (leave fonts to Storybook defaults; avoid hard-coding families)
    textColor: "#0f172a",
    textMutedColor: "#475569",
    textInverseColor: "#ffffff",

    // Toolbar
    barTextColor: "#334155", // slate-700
    barSelectedColor: "#1d4ed8",
    barHoverColor: "#111827",

    // Forms
    inputBg: "#ffffff",
    inputBorder: "#d1d5db", // gray-300
    inputTextColor: "#0f172a",
    inputBorderRadius: 8,
  }),

  // Appearance / layout defaults
  showNav: true,
  showPanel: true,
  panelPosition: "bottom",
  showToolbar: true,
  enableShortcuts: true,
})
