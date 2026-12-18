import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { NotificationBanner } from "./NotificationBanner"

describe("NotificationBanner", () => {
  it("renders title, message and handles dismiss", () => {
    const onDismiss = vi.fn()
    render(<NotificationBanner open title="Theme Saved" message="Tokens exported to CSS." onDismiss={onDismiss} />)
    expect(screen.getByRole("status")).toBeTruthy()
    expect(screen.getByText("Theme Saved")).toBeTruthy()
    expect(screen.getByText("Tokens exported to CSS.")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Dismiss notification" }))
    expect(onDismiss).toHaveBeenCalledTimes(1)
  })
})
