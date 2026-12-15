import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { ProgressView } from "./ProgressView"

describe("ProgressView", () => {
  it("exposes the fraction as a percentage and clamps out-of-range values", () => {
    render(<ProgressView aria-label="Downloading" value={1.7} />)
    const bar = screen.getByRole("progressbar", { name: "Downloading" })
    expect(bar.getAttribute("aria-valuenow")).toBe("100")
  })

  it("is indeterminate without a value", () => {
    render(<ProgressView aria-label="Loading" />)
    const bar = screen.getByRole("progressbar", { name: "Loading" })
    expect(bar.getAttribute("aria-valuenow")).toBeNull()
    expect(bar.className).toContain("ios-progress--indeterminate")
  })
})
