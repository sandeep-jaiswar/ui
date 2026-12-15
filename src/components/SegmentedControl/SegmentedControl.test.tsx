import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { SegmentedControl } from "./SegmentedControl"

const options = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
]

describe("SegmentedControl", () => {
  it("marks the default option as checked", () => {
    render(<SegmentedControl aria-label="Range" options={options} defaultValue="week" />)
    expect(screen.getByRole("radio", { name: "Week" }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByRole("radio", { name: "Day" }).getAttribute("aria-checked")).toBe("false")
  })

  it("selects an option on click and emits the value", () => {
    const onValueChange = vi.fn()
    render(<SegmentedControl aria-label="Range" options={options} defaultValue="day" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "Month" }))
    expect(onValueChange).toHaveBeenCalledWith("month")
  })

  it("moves selection with the arrow keys and wraps around", () => {
    const onValueChange = vi.fn()
    render(<SegmentedControl aria-label="Range" options={options} defaultValue="month" onValueChange={onValueChange} />)
    fireEvent.keyDown(screen.getByRole("radio", { name: "Month" }), { key: "ArrowRight" })
    expect(onValueChange).toHaveBeenLastCalledWith("day")
  })
})
