import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { ThemeProvider, useTheme } from "./ThemeProvider"

function TintReader() {
  const theme = useTheme()
  return <span data-testid="tint">{theme.color.tint}</span>
}

describe("ThemeProvider", () => {
  it("writes token overrides as CSS variables on its wrapper", () => {
    const { container } = render(
      <ThemeProvider theme={{ color: { tint: "#34c759" } }}>
        <p>child</p>
      </ThemeProvider>,
    )
    const wrapper = container.firstElementChild as HTMLElement
    expect(wrapper.className).toContain("ios-theme")
    expect(wrapper.style.getPropertyValue("--ios-color-tint")).toBe("#34c759")
    expect(wrapper.style.getPropertyValue("--ios-color-destructive")).toBe("#ff3b30")
  })

  it("exposes the merged theme to descendants", () => {
    render(
      <ThemeProvider theme={{ color: { tint: "#5856d6" } }}>
        <TintReader />
      </ThemeProvider>,
    )
    expect(screen.getByTestId("tint").textContent).toBe("#5856d6")
  })

  it("falls back to defaults outside a provider", () => {
    render(<TintReader />)
    expect(screen.getByTestId("tint").textContent).toBe("#007aff")
  })

  it("lets nested providers override a subtree", () => {
    render(
      <ThemeProvider theme={{ color: { tint: "#007aff" } }}>
        <ThemeProvider theme={{ color: { tint: "#ff9500" } }}>
          <TintReader />
        </ThemeProvider>
      </ThemeProvider>,
    )
    expect(screen.getByTestId("tint").textContent).toBe("#ff9500")
  })
})
