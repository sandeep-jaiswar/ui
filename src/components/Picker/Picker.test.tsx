import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { Picker } from "./Picker"

describe("Picker", () => {
  it("renders options and selects on click", () => {
    const onValueChange = vi.fn()
    render(
      <Picker
        aria-label="Size"
        options={["Small", "Medium", "Large"]}
        defaultValue="Medium"
        onValueChange={onValueChange}
      />,
    )

    const listbox = screen.getByRole("listbox", { name: "Size" })
    expect(listbox).toBeTruthy()
    expect(screen.getByRole("option", { name: "Medium" }).getAttribute("aria-selected")).toBe("true")

    fireEvent.click(screen.getByRole("option", { name: "Large" }))
    expect(onValueChange).toHaveBeenCalledWith("Large")
    expect(screen.getByRole("option", { name: "Large" }).getAttribute("aria-selected")).toBe("true")
  })

  it("supports keyboard navigation with ArrowDown, ArrowUp, Home and End", () => {
    const onValueChange = vi.fn()
    render(
      <Picker
        aria-label="Size"
        options={["Small", "Medium", "Large"]}
        defaultValue="Small"
        onValueChange={onValueChange}
      />,
    )

    const listbox = screen.getByRole("listbox", { name: "Size" })
    fireEvent.keyDown(listbox, { key: "ArrowDown" })
    expect(onValueChange).toHaveBeenLastCalledWith("Medium")

    fireEvent.keyDown(listbox, { key: "End" })
    expect(onValueChange).toHaveBeenLastCalledWith("Large")

    fireEvent.keyDown(listbox, { key: "Home" })
    expect(onValueChange).toHaveBeenLastCalledWith("Small")

    fireEvent.keyDown(listbox, { key: "ArrowUp" })
    expect(onValueChange).toHaveBeenLastCalledWith("Large")
  })
})
