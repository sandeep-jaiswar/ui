import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "./components/Breadcrumb/Breadcrumb.stories"
import { renderStory } from "./histoire/render-story"

export default function BreadcrumbStory() {
  return (
    <Story title="Breadcrumb" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
      <Variant title="CustomSeparator">{renderStory(meta, stories.CustomSeparator)}</Variant>
    </Story>
  )
}

