import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"


import { Input } from "@/components/Input/index"

const storyMeta = { component: Input }
type ComponentStory = {
  args?: Partial<React.ComponentProps<typeof Input>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Input>) => React.ReactNode
}

export const Default: ComponentStory = {
  args: {
    placeholder: "Type here...",
    className: "border rounded px-3 py-2",
  },
}

export const Disabled: ComponentStory = {
  args: {
    placeholder: "Disabled",
    disabled: true,
    className: "border rounded px-3 py-2",
  },
}

export const WithValue: ComponentStory = {
  args: {
    defaultValue: "Hello",
    className: "border rounded px-3 py-2",
  },
}

export default function InputStory() {
  return (
    <Story title="Input" group="Components">
      <Variant title="Default">{renderStory(storyMeta, Default)}</Variant>
      <Variant title="Disabled">{renderStory(storyMeta, Disabled)}</Variant>
      <Variant title="WithValue">{renderStory(storyMeta, WithValue)}</Variant>
    </Story>
  )
}
