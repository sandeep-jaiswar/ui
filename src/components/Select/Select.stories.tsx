import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/Select/Select"
import type { Meta, StoryObj } from "@/histoire/story-types"

const meta = {
  title: "Components/Forms/Select",
  component: Select,
  tags: ["autodocs"],
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: (
      <>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
        </SelectContent>
      </>
    ),
  },
  render: (args) => (
    <div className="h-[200px]">
      <Select {...args} />
    </div>
  ),
}
