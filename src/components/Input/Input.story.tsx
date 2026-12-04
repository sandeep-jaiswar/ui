import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"

import { renderStory } from "@/histoire/render-story"

import { Input } from "@/components/Input/index"

const storyMeta = { component: Input }
type Story = {
  args?: Partial<React.ComponentProps<typeof Input>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Input>) => React.ReactNode
}

export const Default: Story = {
  args: {
    placeholder: "Type here...",
    className: "border rounded px-3 py-2",
  },
}

export const Disabled: Story = {
  args: {
    placeholder: "Disabled",
    disabled: true,
    className: "border rounded px-3 py-2",
  },
}

export const WithValue: Story = {
  args: {
    defaultValue: "Hello",
    className: "border rounded px-3 py-2",
  },
}

export default function InputStory() {
  return (
    <Story title="Input" group="Components">
      <Variant title="Default">{renderStory(storyMeta, stories.Default)}</Variant>
      <Variant title="Disabled">{renderStory(storyMeta, stories.Disabled)}</Variant>
      <Variant title="WithValue">{renderStory(storyMeta, stories.WithValue)}</Variant>
    </Story>
  )
}
