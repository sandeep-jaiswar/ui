import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "@/components/Charts/BarChart.stories"
import { renderStory } from "@/histoire/render-story"

export default function BarChartStory() {
  return (
    <Story title="BarChart" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
      <Variant title="Colorful">{renderStory(meta, stories.Colorful)}</Variant>
    </Story>
  )
}

