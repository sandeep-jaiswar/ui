import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { Select } from "./Select"

describe("Select", () => {
  it("renders options and reports the selected value", () => {
    const onValueChange = vi.fn()
    render(
      <Select
        aria-label="Size"
        options={[
          { value: "sm", label: "Small" },
          { value: "lg", label: "Large" },
        ]}
        defaultValue="sm"
        onValueChange={onValueChange}
      />,
    )
    fireEvent.change(screen.getByRole("combobox", { name: "Size" }), { target: { value: "lg" } })
    expect(onValueChange).toHaveBeenCalledWith("lg")
  })
})
