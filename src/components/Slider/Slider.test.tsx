import { render, fireEvent, screen } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { Slider } from "@/components/Slider/Slider"
import { CoreProvider } from "@/core"

describe("Slider", () => {
  it("renders with default value", () => {
    const { container } = render(
      <CoreProvider>
        <Slider defaultValue={[50]} max={100} />
      </CoreProvider>
    )
    const fillBar = container.querySelector(".slider__range")
    expect(fillBar).toHaveStyle({ width: "50%" })
  })

  it("handles pointer events to change value", () => {
    const handleChange = vi.fn()
    const { container } = render(
      <CoreProvider>
        <Slider onValueChange={handleChange} max={100} />
      </CoreProvider>
    )

    const track = container.querySelector(".slider__track")
    expect(track).toBeInTheDocument()
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
      left: 0,
      top: 0,
      width: 100,
      height: 10,
      bottom: 10,
      right: 100,
      x: 0,
      y: 0,
      toJSON: () => {},
    })

    if (track) {
      fireEvent.pointerDown(track, { clientX: 50 })
      expect(handleChange).toHaveBeenCalledWith([50])
    }
  })

  it("respects disabled state", () => {
    const handleChange = vi.fn()
    const { container } = render(
      <CoreProvider>
        <Slider disabled onValueChange={handleChange} />
      </CoreProvider>
    )
    const root = container.firstChild
    expect(root).toHaveAttribute("data-disabled", "true")

    const track = container.querySelector(".bg-secondary")
    if (track) {
      fireEvent.pointerDown(track, { clientX: 50 })
      expect(handleChange).not.toHaveBeenCalled()
    }
  })

  it("supports keyboard navigation", () => {
    const handleChange = vi.fn()

    render(
      <CoreProvider>
        <Slider defaultValue={[50]} min={0} max={100} step={10} onValueChange={handleChange} />
      </CoreProvider>
    )

    const thumb = screen.getByRole("slider")
    thumb.focus()
    expect(document.activeElement).toBe(thumb)
    fireEvent.keyDown(thumb, { key: "ArrowRight" })
    expect(handleChange).toHaveBeenCalledWith([60])
    expect(thumb).toHaveAttribute("aria-valuenow", "60")
    fireEvent.keyDown(thumb, { key: "ArrowLeft" })
    expect(handleChange).toHaveBeenCalledWith([50])
    fireEvent.keyDown(thumb, { key: "Home" })
    expect(handleChange).toHaveBeenCalledWith([0])
    fireEvent.keyDown(thumb, { key: "End" })
    expect(handleChange).toHaveBeenCalledWith([100])
  })
})
