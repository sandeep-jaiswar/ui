import { Story, Variant } from "@histoire/plugin-react"
import type React from "react"


import { Checkbox } from "@/components/Checkbox/Checkbox"
import { renderStory } from "@/histoire/render-story"

const storyMeta = { component: Checkbox }
type ComponentStory = {
  args?: Partial<React.ComponentProps<typeof Checkbox>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Checkbox>) => React.ReactNode
}

export const Default: ComponentStory = {
  args: {
    label: "Accept terms and conditions",
  },
}

export const Intents: ComponentStory = {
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

export const Sizes: ComponentStory = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Checkbox label="Small" size="sm" />
      <Checkbox label="Medium" size="md" />
      <Checkbox label="Large" size="lg" />
    </div>
  ),
}

export const Disabled: ComponentStory = {
  args: {
    label: "Cannot click me",
    disabled: true,
  },
}

export default function CheckboxStory() {
  return (
    <Story title="Checkbox" group="Components">
      <Variant title="Default">{renderStory(storyMeta, Default)}</Variant>
      <Variant title="Intents">{renderStory(storyMeta, Intents)}</Variant>
      <Variant title="Sizes">{renderStory(storyMeta, Sizes)}</Variant>
      <Variant title="Disabled">{renderStory(storyMeta, Disabled)}</Variant>
    </Story>
  )
}
