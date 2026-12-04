import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "@/components/Tooltip/Tooltip.stories"
import { renderStory } from "@/histoire/render-story"

export default function TooltipStory() {
  return (
    <Story title="Tooltip" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
    </Story>
  )
}

