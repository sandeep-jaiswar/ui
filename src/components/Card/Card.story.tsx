import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "@/components/Card/Card.stories"
import { renderStory } from "@/histoire/render-story"

export default function CardStory() {
  return (
    <Story title="Card" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
    </Story>
  )
}

