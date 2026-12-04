import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"

import { renderStory } from "@/histoire/render-story"

import { Skeleton } from "@/components/Skeleton/Skeleton"

const storyMeta = { component: Skeleton }
type Story = {
  args?: Partial<React.ComponentProps<typeof Skeleton>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Skeleton>) => React.ReactNode
}

export const Default: Story = {
  args: {
    className: "w-[100px] h-[20px] rounded-full",
  },
  render: (args) => (
    <div className="flex items-center space-x-4">
      <Skeleton {...args} className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton {...args} className="h-4 w-[250px]" />
        <Skeleton {...args} className="h-4 w-[200px]" />
      </div>
    </div>
  ),
}

export default function SkeletonStory() {
  return (
    <Story title="Skeleton" group="Components">
      <Variant title="Default">{renderStory(storyMeta, stories.Default)}</Variant>
    </Story>
  )
}
