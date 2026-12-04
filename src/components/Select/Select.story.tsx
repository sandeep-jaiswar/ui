import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "@/components/Select/Select.stories"
import { renderStory } from "@/histoire/render-story"

export default function SelectStory() {
  return (
    <Story title="Select" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
    </Story>
  )
}

