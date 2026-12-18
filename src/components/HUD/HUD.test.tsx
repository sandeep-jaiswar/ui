import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { HUD } from "./HUD"

describe("HUD", () => {
  it("renders status overlay when open and hides when closed", () => {
    const { rerender } = render(<HUD open label="Copied" />)
    expect(screen.getByRole("status")).toBeTruthy()
    expect(screen.getByText("Copied")).toBeTruthy()

    rerender(<HUD open={false} label="Copied" />)
    expect(screen.queryByRole("status")).toBeNull()
  })
})
