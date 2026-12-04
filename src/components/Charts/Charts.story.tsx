import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"


import { LineChart, PieChart, ScatterChart, BubbleChart, ChartContainer } from "@/components/Charts/index"

const storyMeta = { component: ChartContainer }
type ComponentStory = {
  args?: Partial<React.ComponentProps<typeof ChartContainer>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof ChartContainer>) => React.ReactNode
}

const data = [
  { label: "Jan", value: 400 },
  { label: "Feb", value: 300 },
  { label: "Mar", value: 500 },
  { label: "Apr", value: 280 },
  { label: "May", value: 590 },
]

export const LineVariant: ComponentStory = {
  args: {
    children: <LineChart data={data} strokeWidth={3} />,
  },
  render: (args) => <ChartContainer {...args}>{args.children}</ChartContainer>,
}

export const PieVariant: ComponentStory = {
  args: {
    children: (
      <PieChart
        data={[
          { label: "A", value: 30, color: "#ef4444" },
          { label: "B", value: 50, color: "#3b82f6" },
          { label: "C", value: 20, color: "#eab308" },
        ]}
      />
    ),
  },
  render: (args) => <ChartContainer {...args}>{args.children}</ChartContainer>,
}

export const DonutVariant: ComponentStory = {
  args: {
    children: (
      <PieChart
        innerRadius={60}
        data={[
          { label: "A", value: 30, color: "#ef4444" },
          { label: "B", value: 50, color: "#3b82f6" },
          { label: "C", value: 20, color: "#eab308" },
        ]}
      />
    ),
  },
  render: (args) => <ChartContainer {...args}>{args.children}</ChartContainer>,
}

export const ScatterVariant: ComponentStory = {
  args: {
    children: (
      <ScatterChart
        data={[
          { x: 10, y: 20 },
          { x: 30, y: 50 },
          { x: 50, y: 80 },
          { x: 70, y: 30 },
          { x: 90, y: 60 },
        ]}
        color="#f97316"
      />
    ),
  },
  render: (args) => <ChartContainer {...args}>{args.children}</ChartContainer>,
}

export const BubbleVariant: ComponentStory = {
  args: {
    children: (
      <BubbleChart
        data={[
          { x: 10, y: 20, r: 10, color: "#ef4444" },
          { x: 30, y: 50, r: 20, color: "#3b82f6" },
          { x: 50, y: 80, r: 30, color: "#22c55e" },
          { x: 70, y: 30, r: 15, color: "#eab308" },
        ]}
      />
    ),
  },
  render: (args) => <ChartContainer {...args}>{args.children}</ChartContainer>,
}

export default function ChartsStory() {
  return (
    <Story title="Charts" group="Components">
      <Variant title="LineVariant">{renderStory(storyMeta, LineVariant)}</Variant>
      <Variant title="PieVariant">{renderStory(storyMeta, PieVariant)}</Variant>
      <Variant title="DonutVariant">{renderStory(storyMeta, DonutVariant)}</Variant>
      <Variant title="ScatterVariant">{renderStory(storyMeta, ScatterVariant)}</Variant>
      <Variant title="BubbleVariant">{renderStory(storyMeta, BubbleVariant)}</Variant>
    </Story>
  )
}
