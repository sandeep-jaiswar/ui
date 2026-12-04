import { Progress } from "@/components/Progress/Progress"
import type { Meta, StoryObj } from "@/histoire/story-types"

const meta = {
  title: "Components/Feedback/Progress",
  component: Progress,
  tags: ["autodocs"],
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    value: 60,
    className: "w-[60%]",
  },
  render: (args) => <Progress {...args} />,
}
