import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { createRef } from "react"
import { Button } from "./Button"

describe("Button", () => {
  it("renders a button with type=button by default", () => {
    render(<Button>Done</Button>)
    const button = screen.getByRole("button", { name: "Done" })
    expect(button.getAttribute("type")).toBe("button")
  })

  it("applies variant, size and full-width modifiers", () => {
    render(
      <Button variant="filled" size="lg" fullWidth>
        Save
      </Button>,
    )
    const button = screen.getByRole("button", { name: "Save" })
    expect(button.className).toContain("ios-button--filled")
    expect(button.className).toContain("ios-button--lg")
    expect(button.className).toContain("ios-button--full")
  })

  it("fires onClick", () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Tap</Button>)
    fireEvent.click(screen.getByRole("button", { name: "Tap" }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("forwards refs to the underlying element", () => {
    const ref = createRef<HTMLButtonElement>()
    render(<Button ref={ref}>Ref</Button>)
    expect(ref.current).toBeInstanceOf(HTMLButtonElement)
  })
})
