import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { SearchBar } from "./SearchBar"

describe("SearchBar", () => {
  it("is a labelled search landmark defaulting to the placeholder as name", () => {
    render(<SearchBar />)
    expect(screen.getByRole("search")).toBeTruthy()
    expect(screen.getByRole("searchbox", { name: "Search" })).toBeTruthy()
  })

  it("reports typed text", () => {
    const onValueChange = vi.fn()
    render(<SearchBar onValueChange={onValueChange} />)
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "iphone" } })
    expect(onValueChange).toHaveBeenCalledWith("iphone")
  })

  it("clears the text with the clear button", () => {
    render(<SearchBar defaultValue="abc" />)
    fireEvent.click(screen.getByRole("button", { name: "Clear search" }))
    expect((screen.getByRole("searchbox") as HTMLInputElement).value).toBe("")
  })

  it("shows Cancel while focused and calls onCancel", () => {
    const onCancel = vi.fn()
    render(<SearchBar onCancel={onCancel} />)
    fireEvent.focus(screen.getByRole("searchbox"))
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }))
    expect(onCancel).toHaveBeenCalledTimes(1)
  })
})
