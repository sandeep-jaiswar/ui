import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "./components/Input/Input.stories"
import { renderStory } from "./histoire/render-story"

export default function InputStory() {
  return (
    <Story title="Input" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
      <Variant title="Disabled">{renderStory(meta, stories.Disabled)}</Variant>
      <Variant title="WithValue">{renderStory(meta, stories.WithValue)}</Variant>
    </Story>
  )
}

