import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "@/components/Accordion/Accordion.stories"
import { renderStory } from "@/histoire/render-story"

export default function AccordionStory() {
  return (
    <Story title="Accordion" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
    </Story>
  )
}

