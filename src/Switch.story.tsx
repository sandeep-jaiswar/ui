import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "./components/Switch/Switch.stories"
import { renderStory } from "./histoire/render-story"

export default function SwitchStory() {
  return (
    <Story title="Switch" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
      <Variant title="Intents">{renderStory(meta, stories.Intents)}</Variant>
      <Variant title="Sizes">{renderStory(meta, stories.Sizes)}</Variant>
      <Variant title="Disabled">{renderStory(meta, stories.Disabled)}</Variant>
    </Story>
  )
}

