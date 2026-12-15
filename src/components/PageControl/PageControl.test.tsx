import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { PageControl } from "./PageControl"

describe("PageControl", () => {
  it("describes the current page for screen readers", () => {
    render(<PageControl numberOfPages={3} currentPage={1} />)
    expect(screen.getByRole("img", { name: "Page 2 of 3, current" })).toBeTruthy()
  })

  it("becomes navigable when onPageChange is provided", () => {
    const onPageChange = vi.fn()
    render(<PageControl numberOfPages={3} defaultCurrentPage={0} onPageChange={onPageChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Page 3 of 3" }))
    expect(onPageChange).toHaveBeenCalledWith(2)
  })
})
