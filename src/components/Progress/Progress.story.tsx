import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"

import { renderStory } from "@/histoire/render-story"

import { Progress } from "@/components/Progress/Progress"

const storyMeta = { component: Progress }
type Story = {
  args?: Partial<React.ComponentProps<typeof Progress>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Progress>) => React.ReactNode
}

export const Default: Story = {
  args: {
    value: 60,
    className: "w-[60%]",
  },
  render: (args) => <Progress {...args} />,
}

export default function ProgressStory() {
  return (
    <Story title="Progress" group="Components">
      <Variant title="Default">{renderStory(storyMeta, stories.Default)}</Variant>
    </Story>
  )
}
