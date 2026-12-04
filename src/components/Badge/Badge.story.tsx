import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"

import { renderStory } from "@/histoire/render-story"

import { Badge } from "@/components/Badge/Badge"

const storyMeta = { component: Badge }
type Story = {
  args?: Partial<React.ComponentProps<typeof Badge>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Badge>) => React.ReactNode
}

export const Default: Story = {
  args: {
    children: "Badge",
    intent: "neutral",
  },
}

export const Intents: Story = {
  render: () => (
    <div className="flex gap-2">
      <Badge intent="neutral">Neutral</Badge>
      <Badge intent="primary">Primary</Badge>
      <Badge intent="secondary">Secondary</Badge>
      <Badge intent="success">Success</Badge>
      <Badge intent="warning">Warning</Badge>
      <Badge intent="danger">Danger</Badge>
    </div>
  ),
}

export const Shapes: Story = {
  render: () => (
    <div className="flex gap-2">
      <Badge shape="rounded">Rounded</Badge>
      <Badge shape="pill">Pill</Badge>
    </div>
  ),
}

export default function BadgeStory() {
  return (
    <Story title="Badge" group="Components">
      <Variant title="Default">{renderStory(storyMeta, stories.Default)}</Variant>
      <Variant title="Intents">{renderStory(storyMeta, stories.Intents)}</Variant>
      <Variant title="Shapes">{renderStory(storyMeta, stories.Shapes)}</Variant>
    </Story>
  )
}
