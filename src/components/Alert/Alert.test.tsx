import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { Alert } from "./Alert"

const actions = [
  { label: "Cancel", style: "cancel" as const },
  { label: "Delete", style: "destructive" as const, onPress: vi.fn() },
]

describe("Alert", () => {
  it("renders nothing when closed", () => {
    render(<Alert open={false} title="Hidden" actions={actions} onDismiss={() => {}} />)
    expect(screen.queryByRole("alertdialog")).toBeNull()
  })

  it("renders a labelled alertdialog in a portal when open", () => {
    render(<Alert open title="Delete photo?" message="This cannot be undone." actions={actions} onDismiss={() => {}} />)
    const dialog = screen.getByRole("alertdialog", { name: "Delete photo?" })
    expect(dialog.getAttribute("aria-describedby")).toBeTruthy()
    expect(screen.getByText("This cannot be undone.")).toBeTruthy()
  })

  it("runs the action and then dismisses", () => {
    const onPress = vi.fn()
    const onDismiss = vi.fn()
    render(<Alert open title="Sure?" actions={[{ label: "OK", onPress }]} onDismiss={onDismiss} />)
    fireEvent.click(screen.getByRole("button", { name: "OK" }))
    expect(onPress).toHaveBeenCalledTimes(1)
    expect(onDismiss).toHaveBeenCalledTimes(1)
  })

  it("dismisses on Escape unless dismissible is false", () => {
    const onDismiss = vi.fn()
    const { rerender } = render(<Alert open title="Hi" actions={actions} onDismiss={onDismiss} />)
    fireEvent.keyDown(document, { key: "Escape" })
    expect(onDismiss).toHaveBeenCalledTimes(1)

    rerender(<Alert open dismissible={false} title="Hi" actions={actions} onDismiss={onDismiss} />)
    fireEvent.keyDown(document, { key: "Escape" })
    expect(onDismiss).toHaveBeenCalledTimes(1)
  })

  it("focuses the first action on open", () => {
    render(<Alert open title="Focus" actions={actions} onDismiss={() => {}} />)
    expect(document.activeElement?.textContent).toBe("Cancel")
  })

  it("keeps Tab focus inside the dialog", () => {
    render(<Alert open title="Trap" actions={actions} onDismiss={() => {}} />)
    const [cancel, del] = screen.getAllByRole("button")
    del.focus()
    fireEvent.keyDown(del, { key: "Tab" })
    expect(document.activeElement).toBe(cancel)
    fireEvent.keyDown(cancel, { key: "Tab", shiftKey: true })
    expect(document.activeElement).toBe(del)
  })

  it("makes the page inert and locks scroll while open, then restores focus and state", () => {
    const { rerender } = render(
      <div>
        <button>Trigger</button>
        <Alert open={false} title="Modal" actions={actions} onDismiss={() => {}} />
      </div>,
    )
    const trigger = screen.getByRole("button", { name: "Trigger" })
    trigger.focus()
    const host = trigger.parentElement!.parentElement!
    rerender(
      <div>
        <button>Trigger</button>
        <Alert open title="Modal" actions={actions} onDismiss={() => {}} />
      </div>,
    )
    expect(host.hasAttribute("inert")).toBe(true)
    expect(document.body.style.overflow).toBe("hidden")
    rerender(
      <div>
        <button>Trigger</button>
        <Alert open={false} title="Modal" actions={actions} onDismiss={() => {}} />
      </div>,
    )
    expect(host.hasAttribute("inert")).toBe(false)
    expect(document.body.style.overflow).toBe("")
    expect(document.activeElement).toBe(trigger)
  })
})
