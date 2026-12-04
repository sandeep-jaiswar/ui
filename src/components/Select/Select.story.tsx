import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"

import { renderStory } from "@/histoire/render-story"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/Select/Select"

const storyMeta = { component: Select }
type Story = {
  args?: Partial<React.ComponentProps<typeof Select>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Select>) => React.ReactNode
}

export const Default: Story = {
  args: {
    children: (
      <>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
        </SelectContent>
      </>
    ),
  },
  render: (args) => (
    <div className="h-[200px]">
      <Select {...args} />
    </div>
  ),
}

export default function SelectStory() {
  return (
    <Story title="Select" group="Components">
      <Variant title="Default">{renderStory(storyMeta, stories.Default)}</Variant>
    </Story>
  )
}
