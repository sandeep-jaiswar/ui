import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { ColorPicker } from "./ColorPicker"

describe("ColorPicker", () => {
  it("renders a labelled color input and reports changes", () => {
    const onValueChange = vi.fn()
    render(<ColorPicker label="Tint" value="#0058bc" onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Tint"), { target: { value: "#ff2d55" } })
    expect(onValueChange).toHaveBeenCalledWith("#ff2d55")
  })
})
