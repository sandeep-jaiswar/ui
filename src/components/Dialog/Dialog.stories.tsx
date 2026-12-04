import { Button } from "@/components/Button"
import { Dialog, DialogTrigger, DialogContent, DialogOverlay, DialogPortal } from "@/components/Dialog/Dialog"
import type { Meta, StoryObj } from "@/histoire/story-types"

const meta = {
  title: "Components/Overlays/Dialog",
  component: Dialog,
  tags: ["autodocs"],
  parameters: { controls: { exclude: ["children"] } },
  argTypes: { children: { control: false, table: { disable: true } } },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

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
