import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "@/components/Dialog/Dialog.stories"
import { renderStory } from "@/histoire/render-story"

export default function DialogStory() {
  return (
    <Story title="Dialog" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
    </Story>
  )
}

