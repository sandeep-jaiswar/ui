import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"


import { Avatar } from "@/components/Avatar/Avatar"

const storyMeta = { component: Avatar }
type ComponentStory = {
  args?: Partial<React.ComponentProps<typeof Avatar>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Avatar>) => React.ReactNode
}

export const Default: ComponentStory = {
  args: {
    src: "https://github.com/shadcn.png",
    alt: "@shadcn",
    fallback: "CN",
  },
}

export const Fallback: ComponentStory = {
  args: {
    fallback: "JD",
  },
}

export const Sizes: ComponentStory = {
  render: () => (
    <div className="flex items-end gap-4">
      <Avatar size="sm" fallback="SM" />
      <Avatar size="md" fallback="MD" />
      <Avatar size="lg" fallback="LG" />
    </div>
  ),
}

export default function AvatarStory() {
  return (
    <Story title="Avatar" group="Components">
      <Variant title="Default">{renderStory(storyMeta, Default)}</Variant>
      <Variant title="Fallback">{renderStory(storyMeta, Fallback)}</Variant>
      <Variant title="Sizes">{renderStory(storyMeta, Sizes)}</Variant>
    </Story>
  )
}
