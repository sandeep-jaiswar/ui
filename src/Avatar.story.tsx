import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "./components/Avatar/Avatar.stories"
import { renderStory } from "./histoire/render-story"

export default function AvatarStory() {
  return (
    <Story title="Avatar" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
      <Variant title="Fallback">{renderStory(meta, stories.Fallback)}</Variant>
      <Variant title="Sizes">{renderStory(meta, stories.Sizes)}</Variant>
    </Story>
  )
}

