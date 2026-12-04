import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"

import { renderStory } from "@/histoire/render-story"

import { Alert, AlertTitle, AlertDescription } from "@/components/Alert/Alert"

const storyMeta = { component: Alert }
type Story = {
  args?: Partial<React.ComponentProps<typeof Alert>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Alert>) => React.ReactNode
}

export const Default: Story = {
  render: () => (
    <Alert>
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>You can add components to your app using the cli.</AlertDescription>
    </Alert>
  ),
}

export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive">
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>Your session has expired. Please log in again.</AlertDescription>
    </Alert>
  ),
}

export const Success: Story = {
  render: () => (
    <Alert variant="success">
      <AlertTitle>Success</AlertTitle>
      <AlertDescription>Profile updated successfully.</AlertDescription>
    </Alert>
  ),
}

export default function AlertStory() {
  return (
    <Story title="Alert" group="Components">
      <Variant title="Default">{renderStory(storyMeta, stories.Default)}</Variant>
      <Variant title="Destructive">{renderStory(storyMeta, stories.Destructive)}</Variant>
      <Variant title="Success">{renderStory(storyMeta, stories.Success)}</Variant>
    </Story>
  )
}
