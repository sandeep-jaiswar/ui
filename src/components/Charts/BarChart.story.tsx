import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"

import { renderStory } from "@/histoire/render-story"

import { BarChart } from "@/components/Charts/BarChart"
import { ChartContainer } from "@/components/Charts/ChartContainer"

const storyMeta = { component: BarChart }
type Story = {
  args?: Partial<React.ComponentProps<typeof BarChart>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof BarChart>) => React.ReactNode
}

const simpleData = [
  { label: "Jan", value: 400 },
  { label: "Feb", value: 300 },
  { label: "Mar", value: 200 },
  { label: "Apr", value: 278 },
  { label: "May", value: 189 },
]

const colorfulData = [
  { label: "A", value: 10, color: "#ef4444" },
  { label: "B", value: 20, color: "#f97316" },
  { label: "C", value: 30, color: "#eab308" },
  { label: "D", value: 40, color: "#22c55e" },
  { label: "E", value: 50, color: "#3b82f6" },
]

export const Default: Story = {
  args: {
    data: simpleData,
  },
  render: (args) => (
    <ChartContainer>
      <BarChart {...args} />
    </ChartContainer>
  ),
}

export const Colorful: Story = {
  args: {
    data: colorfulData,
    animate: true,
  },
  render: (args) => (
    <ChartContainer>
      <BarChart {...args} />
    </ChartContainer>
  ),
}

export default function BarChartStory() {
  return (
    <Story title="BarChart" group="Components">
      <Variant title="Default">{renderStory(storyMeta, stories.Default)}</Variant>
      <Variant title="Colorful">{renderStory(storyMeta, stories.Colorful)}</Variant>
    </Story>
  )
}
