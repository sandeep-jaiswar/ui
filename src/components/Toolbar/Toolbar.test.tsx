import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { Toolbar, ToolbarItem } from "./Toolbar"

describe("Toolbar", () => {
  it("renders a toolbar with action items", () => {
    const onShare = vi.fn()
    render(
      <Toolbar aria-label="Document actions">
        <ToolbarItem label="Share" onClick={onShare} />
        <ToolbarItem label="Delete" destructive />
      </Toolbar>,
    )
    expect(screen.getByRole("toolbar", { name: "Document actions" })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Share" }))
    expect(onShare).toHaveBeenCalledTimes(1)
    expect(screen.getByRole("button", { name: "Delete" }).className).toContain("ios-toolbar__item--destructive")
  })
})
