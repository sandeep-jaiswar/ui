import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"

import { renderStory } from "@/histoire/render-story"

import { Button } from "@/components/Button"
import { Dialog, DialogTrigger, DialogContent, DialogOverlay, DialogPortal } from "@/components/Dialog/Dialog"

const storyMeta = { component: Dialog }
type Story = {
  args?: Partial<React.ComponentProps<typeof Dialog>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Dialog>) => React.ReactNode
}

export const Default: Story = {
  args: {
    children: "Dialog Content",
  },
  render: () => (
    <Dialog>
      <DialogTrigger>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent>
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Dialog Title</h2>
            <p className="text-gray-500">This is a dialog content. You can put anything here.</p>
            <div className="flex justify-end">

              <Button intent="secondary">Close (click overlay)</Button>
            </div>
          </div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  ),
}

export default function DialogStory() {
  return (
    <Story title="Dialog" group="Components">
      <Variant title="Default">{renderStory(storyMeta, stories.Default)}</Variant>
    </Story>
  )
}
