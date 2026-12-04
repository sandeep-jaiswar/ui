import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "@/components/Checkbox/Checkbox.stories"
import { renderStory } from "@/histoire/render-story"

export default function CheckboxStory() {
  return (
    <Story title="Checkbox" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
      <Variant title="Intents">{renderStory(meta, stories.Intents)}</Variant>
      <Variant title="Sizes">{renderStory(meta, stories.Sizes)}</Variant>
      <Variant title="Disabled">{renderStory(meta, stories.Disabled)}</Variant>
    </Story>
  )
}

