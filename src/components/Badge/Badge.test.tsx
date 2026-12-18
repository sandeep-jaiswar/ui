import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { Badge } from "./Badge"

describe("Badge", () => {
  it("renders text with tone and variant modifier classes", () => {
    render(
      <Badge tone="destructive" variant="subtle" size="sm">
        9+
      </Badge>,
    )
    const badge = screen.getByText("9+")
    expect(badge.className).toContain("ios-badge--destructive")
    expect(badge.className).toContain("ios-badge--subtle")
    expect(badge.className).toContain("ios-badge--sm")
  })
})
