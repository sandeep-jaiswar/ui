import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { TabBar } from "./TabBar"

const items = [
  { id: "recents", label: "Recents" },
  { id: "contacts", label: "Contacts", badge: 3 },
  { id: "keypad", label: "Keypad" },
]

describe("TabBar", () => {
  it("marks the first item active by default", () => {
    render(<TabBar items={items} />)
    expect(screen.getByRole("button", { name: "Recents" }).getAttribute("aria-current")).toBe("page")
  })

  it("changes the active tab on click and reports the id", () => {
    const onValueChange = vi.fn()
    render(<TabBar items={items} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Keypad" }))
    expect(onValueChange).toHaveBeenCalledWith("keypad")
    expect(screen.getByRole("button", { name: "Keypad" }).getAttribute("aria-current")).toBe("page")
  })

  it("shows badge counts", () => {
    render(<TabBar items={items} />)
    expect(screen.getByLabelText("3 new").textContent).toBe("3")
  })
})
