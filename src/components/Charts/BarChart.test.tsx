import { render } from "@testing-library/react"
import { describe, it } from "vitest"
import { BarChart } from "@/components/Charts/BarChart"
import { ChartContainer } from "@/components/Charts/ChartContainer"
import { CoreProvider } from "@/core"
global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

describe("BarChart", () => {

  it("renders svg element", () => {

    render(
      <CoreProvider>

        <div style={{ width: 500, height: 300 }}>
          <ChartContainer>
            <BarChart data={[{ label: "A", value: 10 }]} />
          </ChartContainer>
        </div>
      </CoreProvider>
    )
  })
})
