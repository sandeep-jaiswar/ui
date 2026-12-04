import { render, screen } from "@testing-library/react"
import { describe, it, expect, vi, beforeEach } from "vitest"
import { AreaChart } from "@/components/Charts/AreaChart"
import { BarChart } from "@/components/Charts/BarChart"
import { LineChart } from "@/components/Charts/LineChart"
import { PieChart } from "@/components/Charts/PieChart"
import { CoreProvider } from "@/core"
const mockUseChart = vi.fn()

vi.mock("@/components/Charts/ChartContainer", () => ({
  useChart: () => mockUseChart(),
  ChartContainer: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}))

describe("Chart Components", () => {
  beforeEach(() => {
    mockUseChart.mockReturnValue({
      width: 500,
      height: 300,
      margin: { top: 20, right: 20, bottom: 30, left: 40 },
    })
  })

  it("renders BarChart bars", () => {
    const data = [
      { label: "A", value: 10 },
      { label: "B", value: 20 },
    ]
    const { container } = render(
      <CoreProvider>
        <BarChart data={data} animate={false} />
      </CoreProvider>
    )
    const rects = container.querySelectorAll("rect")
    expect(rects.length).toBe(2)
    expect(screen.getByText("A")).toBeInTheDocument()
    expect(screen.getByText("B")).toBeInTheDocument()
  })

  it("renders LineChart path and dots", () => {
    const data = [
      { label: "Jan", value: 10 },
      { label: "Feb", value: 20 },
    ]
    const { container } = render(
      <CoreProvider>
        <LineChart data={data} showDots={true} />
      </CoreProvider>
    )
    const dots = container.querySelectorAll("circle")
    expect(dots.length).toBe(2)
    const polyline = container.querySelector("polyline")
    expect(polyline).toBeInTheDocument()
  })

  it("renders AreaChart area and line", () => {
    const data = [{ label: "1", value: 50 }]
    const { container } = render(
      <CoreProvider>
        <AreaChart data={data} />
      </CoreProvider>
    )
    const polylines = container.querySelectorAll("polyline")
    expect(polylines.length).toBe(2)
  })

  it("renders PieChart slices", () => {
    const data = [
      { label: "A", value: 100 },
      { label: "B", value: 100 },
    ]
    const { container } = render(
      <CoreProvider>
        <PieChart data={data} />
      </CoreProvider>
    )
    const paths = container.querySelectorAll("path")
    expect(paths.length).toBe(2)
  })

  it("renders PieChart as Donut", () => {
    const data = [{ label: "A", value: 100 }]
    const { container } = render(
      <CoreProvider>
        <PieChart data={data} innerRadius={50} />
      </CoreProvider>
    )
    const path = container.querySelector("path")
    expect(path).toBeInTheDocument()
  })
})
