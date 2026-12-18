import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { Avatar } from "./Avatar"

describe("Avatar", () => {
  it("renders initials from name when no src is given", () => {
    render(<Avatar name="Sandeep Jaiswar" status="online" />)
    const img = screen.getByRole("img", { name: "Sandeep Jaiswar" })
    expect(img.textContent).toContain("SJ")
    expect(screen.getByLabelText("Status: online")).toBeTruthy()
  })

  it("renders an img element when src is provided", () => {
    render(<Avatar src="https://example.com/a.png" alt="User photo" />)
    const img = screen.getByRole("img", { name: "User photo" }) as HTMLImageElement
    expect(img.src).toContain("example.com/a.png")
  })
})
