import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { Switch } from "@/components/Switch/Switch"
import { CoreProvider } from "@/core"

describe("Switch", () => {
  it("renders with label", () => {
    render(
      <CoreProvider>
        <Switch label="Toggle me" />
      </CoreProvider>
    )
    expect(screen.getByLabelText("Toggle me")).toBeInTheDocument()
  })

  it("toggles checked state", () => {
    const handleChange = vi.fn()
    render(
      <CoreProvider>
        <Switch label="Enable feature" onChange={handleChange} />
      </CoreProvider>
    )
    const switchInput = screen.getByLabelText("Enable feature")
    fireEvent.click(switchInput)
    expect(handleChange).toHaveBeenCalled()
    expect(switchInput).toBeChecked()
  })

  it("respects disabled state", () => {
    render(
      <CoreProvider>
        <Switch label="Disabled" disabled />
      </CoreProvider>
    )
    const switchInput = screen.getByLabelText("Disabled")
    expect(switchInput).toBeDisabled()
  })

  it("renders different sizes", () => {
    const { container } = render(
      <CoreProvider>
        <Switch size="lg" />
      </CoreProvider>
    )
    const track = container.querySelector(".switch-track[data-size='lg']")
    expect(track).toBeInTheDocument()
  })

  it("renders different intents", () => {
    const { container } = render(
      <CoreProvider>
        <Switch intent="success" defaultChecked />
      </CoreProvider>
    )
    const track = container.querySelector(".switch-input[data-intent='success']")
    expect(track).toBeInTheDocument()
  })
})
