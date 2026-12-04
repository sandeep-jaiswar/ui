import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"

import { renderStory } from "@/histoire/render-story"

import { Radio, RadioGroup } from "@/components/Radio/Radio"

const storyMeta = { component: RadioGroup }
type Story = {
  args?: Partial<React.ComponentProps<typeof RadioGroup>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof RadioGroup>) => React.ReactNode
}

export const Default: Story = {
  render: (args) => (
    <RadioGroup {...args} defaultValue="option-one">
      <Radio value="option-one" label="Option One" />
      <Radio value="option-two" label="Option Two" />
      <Radio value="option-three" label="Option Three" />
    </RadioGroup>
  ),
}

export const Intents: Story = {
  render: () => (
    <div className="flex gap-8">
      <RadioGroup defaultValue="1" intent="success">
        <Radio value="1" label="Success Option 1" />
        <Radio value="2" label="Success Option 2" />
      </RadioGroup>
      <RadioGroup defaultValue="1" intent="danger">
        <Radio value="1" label="Danger Option 1" />
        <Radio value="2" label="Danger Option 2" />
      </RadioGroup>
    </div>
  ),
}

export default function RadioStory() {
  return (
    <Story title="Radio" group="Components">
      <Variant title="Default">{renderStory(storyMeta, stories.Default)}</Variant>
      <Variant title="Intents">{renderStory(storyMeta, stories.Intents)}</Variant>
    </Story>
  )
}
