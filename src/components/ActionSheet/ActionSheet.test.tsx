import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { ActionSheet } from "./ActionSheet"

describe("ActionSheet", () => {
  it("renders actions and cancel button in a dialog", () => {
    const onCopy = vi.fn()
    const onDismiss = vi.fn()
    render(
      <ActionSheet
        open
        title="Share Component"
        actions={[
          { label: "Copy JSX", onPress: onCopy },
          { label: "Reset", style: "destructive" },
        ]}
        onDismiss={onDismiss}
      />,
    )

    expect(screen.getByRole("dialog", { name: "Share Component" })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Copy JSX" }))
    expect(onCopy).toHaveBeenCalledTimes(1)
    expect(onDismiss).toHaveBeenCalledTimes(1)
  })

  it("dismisses on Escape and Cancel", () => {
    const onDismiss = vi.fn()
    render(<ActionSheet open actions={[{ label: "Edit" }]} onDismiss={onDismiss} />)
    fireEvent.keyDown(document, { key: "Escape" })
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }))
    expect(onDismiss).toHaveBeenCalledTimes(2)
  })
})
