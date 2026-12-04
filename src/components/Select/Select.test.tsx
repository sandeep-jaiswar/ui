import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/Select/Select"
import { CoreProvider } from "@/core"

describe("Select", () => {
  it("renders trigger with placeholder", () => {
    render(
      <CoreProvider>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Pick a fruit" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apple">Apple</SelectItem>
          </SelectContent>
        </Select>
      </CoreProvider>
    )
    expect(screen.getByRole("combobox")).toHaveTextContent("Pick a fruit")
  })

  it("opens content on click and selects item", () => {
    const handleChange = vi.fn()
    render(
      <CoreProvider>
        <Select onValueChange={handleChange}>
          <SelectTrigger>
            <SelectValue placeholder="Select..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
          </SelectContent>
        </Select>
      </CoreProvider>
    )

    const trigger = screen.getByRole("combobox")
    fireEvent.click(trigger)

    const appleOption = screen.getByText("Apple")
    expect(appleOption).toBeInTheDocument()

    fireEvent.click(appleOption)
    expect(handleChange).toHaveBeenCalledWith("apple")
  })

  it("renders selected value", () => {
    render(
      <CoreProvider>
        <Select defaultValue="banana">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
          </SelectContent>
        </Select>
      </CoreProvider>
    )
    expect(screen.getByRole("combobox")).toHaveTextContent("banana")
  })
  it("supports keyboard navigation", async () => {
    const handleChange = vi.fn()
    render(
      <CoreProvider>
        <Select onValueChange={handleChange}>
          <SelectTrigger>
            <SelectValue placeholder="Select..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
            <SelectItem value="cherry">Cherry</SelectItem>
          </SelectContent>
        </Select>
      </CoreProvider>
    )

    const trigger = screen.getByRole("combobox")
    trigger.focus()
    expect(document.activeElement).toBe(trigger)
    fireEvent.keyDown(trigger, { key: "ArrowDown" })
    const listbox = await screen.findByRole("listbox")
    expect(listbox).toBeInTheDocument()
    const banana = screen.getByText("Banana")
    fireEvent.keyDown(listbox, { key: "ArrowDown" })

    banana.focus()
    fireEvent.keyDown(banana, { key: "Enter" })
    expect(handleChange).toHaveBeenCalledWith("banana")
  })
})
