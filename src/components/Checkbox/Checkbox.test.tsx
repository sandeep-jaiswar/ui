import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { Checkbox } from "@/components/Checkbox/Checkbox"
import { CoreProvider } from "@/core"

describe("Checkbox", () => {
  it("renders with label", () => {
    render(
      <CoreProvider>
        <Checkbox label="Accept terms" />
      </CoreProvider>
    )
    expect(screen.getByLabelText("Accept terms")).toBeInTheDocument()
  })

  it("toggles checked state", () => {
    const handleChange = vi.fn()
    render(
      <CoreProvider>
        <Checkbox label="Toggle me" onChange={handleChange} />
      </CoreProvider>
    )
    const checkbox = screen.getByLabelText("Toggle me")
    fireEvent.click(checkbox)
    expect(handleChange).toHaveBeenCalled()
    expect(checkbox).toBeChecked()
  })

  it("respects disabled state", () => {
    const handleChange = vi.fn()
    render(
      <CoreProvider>
        <Checkbox label="Disabled" disabled onChange={handleChange} />
      </CoreProvider>
    )
    const checkbox = screen.getByLabelText("Disabled")
    expect(checkbox).toBeDisabled()
  })

  it("renders different sizes", () => {
    const { container } = render(
      <CoreProvider>
        <Checkbox size="lg" />
      </CoreProvider>
    )
    const input = container.querySelector("input")
    expect(input).toHaveAttribute("data-size", "lg")
  })

  it("renders different intents", () => {
    const { container } = render(
      <CoreProvider>
        <Checkbox intent="danger" />
      </CoreProvider>
    )
    const input = container.querySelector("input")
    expect(input).toHaveAttribute("data-intent", "danger")
  })
})
