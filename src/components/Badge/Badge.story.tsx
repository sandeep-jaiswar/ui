import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "@/components/Badge/Badge.stories"
import { renderStory } from "@/histoire/render-story"

export default function BadgeStory() {
  return (
    <Story title="Badge" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
      <Variant title="Intents">{renderStory(meta, stories.Intents)}</Variant>
      <Variant title="Shapes">{renderStory(meta, stories.Shapes)}</Variant>
    </Story>
  )
}

