import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "./components/Drawer/Drawer.stories"
import { renderStory } from "./histoire/render-story"

export default function DrawerStory() {
  return (
    <Story title="Drawer" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
      <Variant title="TopSide">{renderStory(meta, stories.TopSide)}</Variant>
    </Story>
  )
}

