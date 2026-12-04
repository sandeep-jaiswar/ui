import { Story, Variant } from "@histoire/plugin-react"
import type React from "react"


import { Button } from "@/components/Button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/Tooltip/Tooltip"
import { renderStory } from "@/histoire/render-story"

const storyMeta = { component: Tooltip }
type ComponentStory = {
  args?: Partial<React.ComponentProps<typeof Tooltip>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Tooltip>) => React.ReactNode
}

export const Default: ComponentStory = {
  args: {
    children: null,
  },
  render: () => (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="outline">Hover me</Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Add to library</p>
      </TooltipContent>
    </Tooltip>
  ),
}

export default function TooltipStory() {
  return (
    <Story title="Tooltip" group="Components">
      <Variant title="Default">{renderStory(storyMeta, Default)}</Variant>
    </Story>
  )
}
