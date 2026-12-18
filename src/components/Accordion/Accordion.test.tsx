import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { Accordion } from "./Accordion"

describe("Accordion", () => {
  it("toggles region visibility via aria-expanded", () => {
    const onOpenChange = vi.fn()
    render(
      <Accordion title="Token Overrides" onOpenChange={onOpenChange}>
        Override CSS variables.
      </Accordion>,
    )

    const btn = screen.getByRole("button", { name: "Token Overrides" })
    expect(btn.getAttribute("aria-expanded")).toBe("false")
    expect(screen.queryByRole("region")).toBeNull()

    fireEvent.click(btn)
    expect(btn.getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByRole("region", { name: "Token Overrides" })).toBeTruthy()
    expect(onOpenChange).toHaveBeenCalledWith(true)
  })
})
