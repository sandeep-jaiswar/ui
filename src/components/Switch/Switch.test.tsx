import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { useState } from "react"
import { Switch } from "./Switch"

describe("Switch", () => {
  it("exposes switch role and state", () => {
    render(<Switch defaultChecked aria-label="Wi-Fi" />)
    const toggle = screen.getByRole("switch", { name: "Wi-Fi" })
    expect(toggle.getAttribute("aria-checked")).toBe("true")
  })

  it("toggles when uncontrolled and reports the change", () => {
    const onCheckedChange = vi.fn()
    render(<Switch aria-label="Sound" onCheckedChange={onCheckedChange} />)
    const toggle = screen.getByRole("switch", { name: "Sound" })
    fireEvent.click(toggle)
    expect(onCheckedChange).toHaveBeenLastCalledWith(true)
    expect(toggle.getAttribute("aria-checked")).toBe("true")
  })

  it("respects controlled value", () => {
    function Controlled() {
      const [on, setOn] = useState(false)
      return <Switch aria-label="Bluetooth" checked={on} onCheckedChange={setOn} />
    }
    render(<Controlled />)
    const toggle = screen.getByRole("switch", { name: "Bluetooth" })
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-checked")).toBe("true")
  })

  it("does not change when disabled", () => {
    const onCheckedChange = vi.fn()
    render(<Switch aria-label="Locked" disabled onCheckedChange={onCheckedChange} />)
    fireEvent.click(screen.getByRole("switch", { name: "Locked" }))
    expect(onCheckedChange).not.toHaveBeenCalled()
  })
})
