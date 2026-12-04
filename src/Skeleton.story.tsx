import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "@/components/Skeleton/Skeleton.stories"
import { renderStory } from "@/histoire/render-story"

export default function SkeletonStory() {
  return (
    <Story title="Skeleton" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
    </Story>
  )
}

