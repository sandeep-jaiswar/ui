import { Story, Variant } from "@histoire/plugin-react"
import meta, * as stories from "./components/NavigationMenu/NavigationMenu.stories"
import { renderStory } from "./histoire/render-story"

export default function NavigationMenuStory() {
  return (
    <Story title="NavigationMenu" group="Components">
      <Variant title="Default">{renderStory(meta, stories.Default)}</Variant>
    </Story>
  )
}

