import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { Slider } from "./Slider"

describe("Slider", () => {
  it("renders a labelled range input with bounds", () => {
    render(<Slider aria-label="Brightness" min={0} max={10} defaultValue={4} />)
    const input = screen.getByRole("slider", { name: "Brightness" }) as HTMLInputElement
    expect(input.min).toBe("0")
    expect(input.max).toBe("10")
    expect(input.value).toBe("4")
  })

  it("reports numeric values on change", () => {
    const onValueChange = vi.fn()
    render(<Slider aria-label="Volume" onValueChange={onValueChange} />)
    fireEvent.change(screen.getByRole("slider", { name: "Volume" }), { target: { value: "42" } })
    expect(onValueChange).toHaveBeenCalledWith(42)
  })

  it("writes the progress percentage as a CSS variable", () => {
    render(<Slider aria-label="Progress" min={0} max={200} value={50} onValueChange={() => {}} />)
    const input = screen.getByRole("slider", { name: "Progress" })
    expect(input.getAttribute("style")).toContain("--ios-slider-progress: 25%")
  })
})
