import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { EmptyState } from "./EmptyState"
import { Button } from "../Button/Button"

describe("EmptyState", () => {
  it("renders title, description and primary action", () => {
    render(
      <EmptyState
        title="No Saved Presets"
        description="Create a token preset to see it listed here."
        action={<Button variant="filled">Create Preset</Button>}
      />,
    )
    expect(screen.getByRole("heading", { name: "No Saved Presets" })).toBeTruthy()
    expect(screen.getByText("Create a token preset to see it listed here.")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Create Preset" })).toBeTruthy()
  })
})
