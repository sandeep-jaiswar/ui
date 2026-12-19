import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { ThemeProvider, useColorScheme, useTheme } from "./ThemeProvider"

function ThemeReader() {
  const theme = useTheme()
  const scheme = useColorScheme()
  return (
    <div>
      <span data-testid="tint">{theme.color.tint}</span>
      <span data-testid="bg">{theme.color.background}</span>
      <span data-testid="scheme">{scheme}</span>
    </div>
  )
}

describe("ThemeProvider", () => {
  it("writes token overrides as CSS variables on its wrapper", () => {
    const { container } = render(
      <ThemeProvider theme={{ color: { tint: "#34c759" } }}>
        <p>child</p>
      </ThemeProvider>,
    )
    const wrapper = container.firstElementChild as HTMLElement
    expect(wrapper.className).toContain("theme-provider")
    expect(wrapper.getAttribute("data-color-scheme")).toBe("light")
    expect(wrapper.style.getPropertyValue("--ui-color-tint")).toBe("#34c759")
    expect(wrapper.style.getPropertyValue("--ui-color-destructive")).toBe("#BA1A1A")
  })

  it("exposes the merged theme to descendants", () => {
    render(
      <ThemeProvider theme={{ color: { tint: "#5856d6" } }}>
        <ThemeReader />
      </ThemeProvider>,
    )
    expect(screen.getByTestId("tint").textContent).toBe("#5856d6")
  })

  it("falls back to defaults outside a provider", () => {
    render(<ThemeReader />)
    expect(screen.getByTestId("tint").textContent).toBe("#0058BC")
    expect(screen.getByTestId("scheme").textContent).toBe("light")
  })

  it("supports dark colorScheme and named presets", () => {
    const { container } = render(
      <ThemeProvider colorScheme="dark">
        <ThemeReader />
      </ThemeProvider>,
    )
    const wrapper = container.firstElementChild as HTMLElement
    expect(wrapper.getAttribute("data-color-scheme")).toBe("dark")
    expect(screen.getByTestId("bg").textContent).toBe("#10131B")
    expect(screen.getByTestId("scheme").textContent).toBe("dark")
  })

  it("lets nested providers inherit and override a subtree", () => {
    render(
      <ThemeProvider colorScheme="dark" theme={{ color: { tint: "#007aff" } }}>
        <ThemeProvider theme={{ color: { tint: "#ff9500" } }}>
          <ThemeReader />
        </ThemeProvider>
      </ThemeProvider>,
    )
    expect(screen.getByTestId("tint").textContent).toBe("#ff9500")
    expect(screen.getByTestId("bg").textContent).toBe("#10131B")
    expect(screen.getByTestId("scheme").textContent).toBe("dark")
  })
})
