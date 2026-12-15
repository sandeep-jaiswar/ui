import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { Stepper } from "./Stepper"

describe("Stepper", () => {
  it("increments and decrements by step", () => {
    const onValueChange = vi.fn()
    render(<Stepper aria-label="Quantity" defaultValue={2} step={2} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Increase" }))
    expect(onValueChange).toHaveBeenLastCalledWith(4)
    fireEvent.click(screen.getByRole("button", { name: "Decrease" }))
    expect(onValueChange).toHaveBeenLastCalledWith(2)
  })

  it("disables the buttons at the bounds", () => {
    render(<Stepper aria-label="Quantity" defaultValue={5} min={0} max={5} />)
    expect((screen.getByRole("button", { name: "Increase" }) as HTMLButtonElement).disabled).toBe(true)
    expect((screen.getByRole("button", { name: "Decrease" }) as HTMLButtonElement).disabled).toBe(false)
  })

  it("clamps the default value into the allowed range", () => {
    render(<Stepper aria-label="Quantity" defaultValue={99} min={0} max={10} />)
    expect(screen.getByText("10")).toBeTruthy()
    expect((screen.getByRole("button", { name: "Increase" }) as HTMLButtonElement).disabled).toBe(true)
  })
})
