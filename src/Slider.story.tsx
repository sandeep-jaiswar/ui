import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "@/components/Slider/Slider.stories"
import { renderStory } from "@/histoire/render-story"

export default function SliderStory() {
  return (
    <Story title="Slider" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
      <Variant title="Disabled">{renderStory(meta, stories.Disabled)}</Variant>
    </Story>
  )
}

