import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { ModalSheet } from "./ModalSheet"

describe("ModalSheet", () => {
  it("renders title, body and Cancel / Done actions", () => {
    const onDone = vi.fn()
    const onDismiss = vi.fn()
    render(
      <ModalSheet open title="New Preset" onDone={onDone} onDismiss={onDismiss}>
        Body content
      </ModalSheet>,
    )

    expect(screen.getByRole("dialog", { name: "New Preset" })).toBeTruthy()
    expect(screen.getByText("Body content")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Done" }))
    expect(onDone).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }))
    expect(onDismiss).toHaveBeenCalledTimes(1)
  })
})
