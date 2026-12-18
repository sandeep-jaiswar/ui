import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { Popover } from "./Popover"

describe("Popover", () => {
  it("opens menu from trigger and executes item onSelect", () => {
    const onDup = vi.fn()
    render(
      <Popover
        trigger={<span>Actions</span>}
        items={[
          { label: "Duplicate", shortcut: "⌘D", onSelect: onDup },
          { label: "Delete", destructive: true },
        ]}
      />,
    )

    expect(screen.queryByRole("menu")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Actions" }))
    expect(screen.getByRole("menu")).toBeTruthy()
    fireEvent.click(screen.getByRole("menuitem", { name: /Duplicate/ }))
    expect(onDup).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole("menu")).toBeNull()
  })
})
