import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "./components/Radio/Radio.stories"
import { renderStory } from "./histoire/render-story"

export default function RadioStory() {
  return (
    <Story title="Radio" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
      <Variant title="Intents">{renderStory(meta, stories.Intents)}</Variant>
    </Story>
  )
}

