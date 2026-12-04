// @vitest-environment jsdom
import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { Progress } from "@/components/Progress/Progress"

describe("Progress", () => {
  it("renders with correct value", () => {
    render(<Progress value={50} />)
    const progressBar = screen.getByRole("progressbar")
    expect(progressBar).toBeInTheDocument()
    expect(progressBar).toHaveAttribute("aria-valuenow", "50")
  })

  it("clamps value between 0 and max", () => {
    render(<Progress value={150} />)
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100")
  })

  it("handles undefined value", () => {
    render(<Progress />)
    // Should treat as 0
    expect(screen.getByRole("progressbar")).toBeInTheDocument()
  })

  it("handles custom max", () => {
    render(<Progress value={50} max={200} />)
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuemax", "200")
    // Percent logic: 50/200 = 25% -> transform: translateX(-75%)
  })
})
