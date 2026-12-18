import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { createRef } from "react"
import { TextField } from "./TextField"

describe("TextField", () => {
  it("renders a labelled textbox and fires onValueChange", () => {
    const onValueChange = vi.fn()
    render(<TextField label="Email" placeholder="you@company.com" onValueChange={onValueChange} />)
    const input = screen.getByRole("textbox", { name: "Email" })
    fireEvent.change(input, { target: { value: "hi@test.com" } })
    expect(onValueChange).toHaveBeenCalledWith("hi@test.com")
  })

  it("shows error state with aria-invalid and aria-describedby", () => {
    render(<TextField label="Email" error="Invalid email" />)
    const input = screen.getByRole("textbox", { name: "Email" })
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(input.getAttribute("aria-describedby")).toBeTruthy()
    expect(screen.getByText("Invalid email")).toBeTruthy()
  })

  it("clears the value when clear button is pressed", () => {
    const onValueChange = vi.fn()
    const onClear = vi.fn()
    render(<TextField label="Name" defaultValue="Sandeep" onValueChange={onValueChange} onClear={onClear} />)
    fireEvent.click(screen.getByRole("button", { name: "Clear input" }))
    expect(onValueChange).toHaveBeenCalledWith("")
    expect(onClear).toHaveBeenCalledTimes(1)
  })

  it("forwards refs to the input element", () => {
    const ref = createRef<HTMLInputElement>()
    render(<TextField ref={ref} label="Ref" />)
    expect(ref.current).toBeInstanceOf(HTMLInputElement)
  })
})
