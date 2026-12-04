import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "@/components/Tabs/Tabs.stories"
import { renderStory } from "@/histoire/render-story"

export default function TabsStory() {
  return (
    <Story title="Tabs" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
    </Story>
  )
}

