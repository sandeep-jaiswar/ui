import type { Preview } from "@storybook/react-vite"
import "../src/styles/global.css"
import "./preview.css"

import React from "react"
import { CoreProvider } from "../src/core"

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Global theme for components",
      defaultValue: "light",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "light", icon: "circlehollow", title: "Light" },
          { value: "dark", icon: "circle", title: "Dark" },
          { value: "system", icon: "sync", title: "System" },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const themeMode = context.globals.theme || "light"
      return (
        <CoreProvider config={{ theme: { mode: themeMode } }}>
          <Story />
        </CoreProvider>
      )
    },
  ],
  parameters: {
    layout: "padded",
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#020817" },
        { name: "muted", value: "#f8fafc" },
      ],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: { toc: true },
  },
}

export default preview
