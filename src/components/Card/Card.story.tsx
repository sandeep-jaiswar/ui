import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"

import { renderStory } from "@/histoire/render-story"

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/Card/Card"

const storyMeta = { component: Card }
type Story = {
  args?: Partial<React.ComponentProps<typeof Card>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Card>) => React.ReactNode
}

export const Default: Story = {
  render: (args) => (
    <Card {...args} className="w-[350px]">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one-click.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Main content area for the card.</p>
      </CardContent>
      <CardFooter>
        <button className="text-sm font-medium text-blue-600">Deploy</button>
      </CardFooter>
    </Card>
  ),
  args: {
    variant: "surface",
    hoverEffect: "lift",
  },
}

export default function CardStory() {
  return (
    <Story title="Card" group="Components">
      <Variant title="Default">{renderStory(storyMeta, stories.Default)}</Variant>
    </Story>
  )
}
