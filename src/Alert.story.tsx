import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "./components/Alert/Alert.stories"
import { renderStory } from "./histoire/render-story"

export default function AlertStory() {
  return (
    <Story title="Alert" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
      <Variant title="Destructive">{renderStory(meta, stories.Destructive)}</Variant>
      <Variant title="Success">{renderStory(meta, stories.Success)}</Variant>
    </Story>
  )
}

