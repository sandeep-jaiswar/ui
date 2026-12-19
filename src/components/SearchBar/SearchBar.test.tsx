import { describe, expect, it, vi } from "vitest"
import { act, fireEvent, render, screen } from "@testing-library/react"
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
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "query" } })
    expect(onValueChange).toHaveBeenCalledWith("query")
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

  it("keeps focus in the input when the clear button is pressed", () => {
    render(<SearchBar defaultValue="abc" />)
    const input = screen.getByRole("searchbox")
    input.focus()
    const mouseDown = fireEvent.mouseDown(screen.getByRole("button", { name: "Clear search" }))
    expect(mouseDown).toBe(false) // * default prevented, so the input never blurs
    fireEvent.click(screen.getByRole("button", { name: "Clear search" }))
    expect(document.activeElement).toBe(input)
  })

  it("blurs the input and clears the text on Cancel", () => {
    render(<SearchBar defaultValue="abc" />)
    const input = screen.getByRole("searchbox") as HTMLInputElement
    act(() => input.focus())
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }))
    expect(input.value).toBe("")
    expect(document.activeElement).not.toBe(input)
  })
})
