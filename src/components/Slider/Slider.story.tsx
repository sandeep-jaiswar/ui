import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"

import { renderStory } from "@/histoire/render-story"

import { Slider } from "@/components/Slider/Slider"

const storyMeta = { component: Slider }
type Story = {
  args?: Partial<React.ComponentProps<typeof Slider>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Slider>) => React.ReactNode
}

export const Default: Story = {
  args: {
    defaultValue: [50],
    max: 100,
    step: 1,
  },
}

export const Disabled: Story = {
  args: {
    defaultValue: [30],
    disabled: true,
  },
}

export default function SliderStory() {
  return (
    <Story title="Slider" group="Components">
      <Variant title="Default">{renderStory(storyMeta, stories.Default)}</Variant>
      <Variant title="Disabled">{renderStory(storyMeta, stories.Disabled)}</Variant>
    </Story>
  )
}
