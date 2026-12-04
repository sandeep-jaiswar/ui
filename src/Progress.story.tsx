import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "./components/Progress/Progress.stories"
import { renderStory } from "./histoire/render-story"

export default function ProgressStory() {
  return (
    <Story title="Progress" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
    </Story>
  )
}

