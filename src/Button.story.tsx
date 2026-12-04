import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "./components/Button/Button.stories"
import { renderStory } from "./histoire/render-story"

export default function ButtonStory() {
  return (
    <Story title="Button" group="Components">
      <Variant title="Primary">{renderStory(meta, stories.Primary)}</Variant>
      <Variant title="Secondary">{renderStory(meta, stories.Secondary)}</Variant>
      <Variant title="WithOnClick">{renderStory(meta, stories.WithOnClick)}</Variant>
      <Variant title="IntentMatrix">{renderStory(meta, stories.IntentMatrix)}</Variant>
      <Variant title="Sizes">{renderStory(meta, stories.Sizes)}</Variant>
      <Variant title="Shapes">{renderStory(meta, stories.Shapes)}</Variant>
      <Variant title="States">{renderStory(meta, stories.States)}</Variant>
      <Variant title="Icons">{renderStory(meta, stories.Icons)}</Variant>
    </Story>
  )
}

