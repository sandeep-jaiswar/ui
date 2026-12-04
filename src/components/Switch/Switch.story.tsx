import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"

import { renderStory } from "@/histoire/render-story"

import { Switch } from "@/components/Switch/Switch"

const storyMeta = { component: Switch }
type Story = {
  args?: Partial<React.ComponentProps<typeof Switch>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Switch>) => React.ReactNode
}

export const Default: Story = {
  args: {
    label: "Airplane mode",
  },
}

export const Intents: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Switch label="Primary" intent="primary" defaultChecked />
      <Switch label="Secondary" intent="secondary" defaultChecked />
      <Switch label="Success" intent="success" defaultChecked />
      <Switch label="Danger" intent="danger" defaultChecked />
      <Switch label="Warning" intent="warning" defaultChecked />
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Switch label="Small" size="sm" />
      <Switch label="Medium" size="md" />
      <Switch label="Large" size="lg" />
    </div>
  ),
}

export const Disabled: Story = {
  args: {
    label: "Cannot toggle me",
    disabled: true,
  },
}

export default function SwitchStory() {
  return (
    <Story title="Switch" group="Components">
      <Variant title="Default">{renderStory(storyMeta, stories.Default)}</Variant>
      <Variant title="Intents">{renderStory(storyMeta, stories.Intents)}</Variant>
      <Variant title="Sizes">{renderStory(storyMeta, stories.Sizes)}</Variant>
      <Variant title="Disabled">{renderStory(storyMeta, stories.Disabled)}</Variant>
    </Story>
  )
}
