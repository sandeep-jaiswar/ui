import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"

import { renderStory } from "@/histoire/render-story"

import { Checkbox } from "@/components/Checkbox/Checkbox"

const storyMeta = { component: Checkbox }
type Story = {
  args?: Partial<React.ComponentProps<typeof Checkbox>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Checkbox>) => React.ReactNode
}

export const Default: Story = {
  args: {
    label: "Accept terms and conditions",
  },
}

export const Intents: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Checkbox label="Primary" intent="primary" defaultChecked />
      <Checkbox label="Secondary" intent="secondary" defaultChecked />
      <Checkbox label="Success" intent="success" defaultChecked />
      <Checkbox label="Danger" intent="danger" defaultChecked />
      <Checkbox label="Warning" intent="warning" defaultChecked />
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Checkbox label="Small" size="sm" />
      <Checkbox label="Medium" size="md" />
      <Checkbox label="Large" size="lg" />
    </div>
  ),
}

export const Disabled: Story = {
  args: {
    label: "Cannot click me",
    disabled: true,
  },
}

export default function CheckboxStory() {
  return (
    <Story title="Checkbox" group="Components">
      <Variant title="Default">{renderStory(storyMeta, stories.Default)}</Variant>
      <Variant title="Intents">{renderStory(storyMeta, stories.Intents)}</Variant>
      <Variant title="Sizes">{renderStory(storyMeta, stories.Sizes)}</Variant>
      <Variant title="Disabled">{renderStory(storyMeta, stories.Disabled)}</Variant>
    </Story>
  )
}
