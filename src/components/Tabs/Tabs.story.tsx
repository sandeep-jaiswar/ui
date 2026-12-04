import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"

import { renderStory } from "@/histoire/render-story"

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/Tabs/Tabs"

const storyMeta = { component: Tabs }
type Story = {
  args?: Partial<React.ComponentProps<typeof Tabs>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Tabs>) => React.ReactNode
}

export const Default: Story = {
  args: {
    defaultValue: "account",
    className: "w-[400px]",
    children: (
      <>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          <div className="rounded-md border p-4">
            <h3 className="text-lg font-medium">Account</h3>
            <p className="text-sm text-gray-500">Make changes to your account here.</p>
          </div>
        </TabsContent>
        <TabsContent value="password">
          <div className="rounded-md border p-4">
            <h3 className="text-lg font-medium">Password</h3>
            <p className="text-sm text-gray-500">Change your password here.</p>
          </div>
        </TabsContent>
      </>
    ),
  },
  render: (args) => <Tabs {...args}>{args.children}</Tabs>,
}

export default function TabsStory() {
  return (
    <Story title="Tabs" group="Components">
      <Variant title="Default">{renderStory(storyMeta, stories.Default)}</Variant>
    </Story>
  )
}
