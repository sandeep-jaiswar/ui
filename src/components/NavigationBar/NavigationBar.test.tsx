import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { NavigationBar } from "./NavigationBar"

describe("NavigationBar", () => {
  it("renders the title as a heading at the requested level", () => {
    render(<NavigationBar title="Settings" headingLevel={2} />)
    expect(screen.getByRole("heading", { level: 2, name: "Settings" })).toBeTruthy()
  })

  it("shows a back button that calls onBack", () => {
    const onBack = vi.fn()
    render(<NavigationBar title="Wi-Fi" backLabel="Settings" onBack={onBack} />)
    fireEvent.click(screen.getByRole("button", { name: "Settings" }))
    expect(onBack).toHaveBeenCalledTimes(1)
  })

  it("renders trailing actions", () => {
    render(<NavigationBar title="Inbox" rightAction={<button type="button">Edit</button>} />)
    expect(screen.getByRole("button", { name: "Edit" })).toBeTruthy()
  })
})
