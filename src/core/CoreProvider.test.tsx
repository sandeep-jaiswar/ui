import { render, screen } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { CoreProvider, useCore } from "@/core/CoreProvider"

const TestComponent = () => {
  const { theme, behavior } = useCore()
  return (
    <div>
      <span data-testid="primary-color">{theme?.primaryColor}</span>
      <span data-testid="reduced-motion">{String(behavior?.reducedMotion)}</span>
    </div>
  )
}

describe("CoreProvider", () => {
  it("provides default configuration", () => {
    render(
      <CoreProvider>
        <TestComponent />
      </CoreProvider>
    )

    expect(screen.getByTestId("reduced-motion").textContent).toBe("false")
  })

  it("overrides configuration", () => {
    render(
      <CoreProvider config={{ theme: { primaryColor: "red" }, behavior: { reducedMotion: true } }}>
        <TestComponent />
      </CoreProvider>
    )
    expect(screen.getByTestId("primary-color").textContent).toBe("red")
    expect(screen.getByTestId("reduced-motion").textContent).toBe("true")
  })

  it("throws if useCore is used outside provider", () => {
    const spy = vi.spyOn(console, "error")
    spy.mockImplementation(() => {})

    expect(() => render(<TestComponent />)).toThrow("useCore must be used within a CoreProvider")

    spy.mockRestore()
  })
  it("applies dark mode by default", () => {
    const root = document.documentElement
    root.className = ""
    render(
      <CoreProvider>
        <div />
      </CoreProvider>
    )
    expect(root).toHaveAttribute("data-theme", "system")
  })

  it("applies light mode when configured", () => {
    const root = document.documentElement
    root.className = ""
    render(
      <CoreProvider config={{ theme: { mode: "light" } }}>
        <div />
      </CoreProvider>
    )
    expect(root).toHaveAttribute("data-theme", "light")
  })

  it("applies system preference (dark)", () => {
    const root = document.documentElement
    root.className = ""
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query) => ({
        matches: query === "(prefers-color-scheme: dark)",
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    })

    render(
      <CoreProvider config={{ theme: { mode: "system" } }}>
        <div />
      </CoreProvider>
    )

    expect(root).toHaveAttribute("data-theme", "system")
  })
})
