import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "./components/Charts/Charts.stories"
import { renderStory } from "./histoire/render-story"

export default function ChartsStory() {
  return (
    <Story title="Charts" group="Components">
      <Variant title="LineVariant">{renderStory(meta, stories.LineVariant)}</Variant>
      <Variant title="PieVariant">{renderStory(meta, stories.PieVariant)}</Variant>
      <Variant title="DonutVariant">{renderStory(meta, stories.DonutVariant)}</Variant>
      <Variant title="ScatterVariant">{renderStory(meta, stories.ScatterVariant)}</Variant>
      <Variant title="BubbleVariant">{renderStory(meta, stories.BubbleVariant)}</Variant>
    </Story>
  )
}

