import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { ActivityIndicator } from "./ActivityIndicator"

describe("ActivityIndicator", () => {
  it("announces loading by default", () => {
    render(<ActivityIndicator />)
    expect(screen.getByRole("status", { name: "Loading" })).toBeTruthy()
  })

  it("accepts a custom label", () => {
    render(<ActivityIndicator label="Syncing contacts" size="lg" />)
    expect(screen.getByRole("status", { name: "Syncing contacts" }).className).toContain("ios-spinner--lg")
  })
})
