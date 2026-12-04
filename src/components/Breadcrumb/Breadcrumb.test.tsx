import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from "@/components/Breadcrumb/Breadcrumb"

describe("Breadcrumb", () => {
  it("renders items and default separators", () => {
    render(
      <Breadcrumb>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="/components">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </Breadcrumb>
    )

    expect(screen.getByRole("navigation")).toBeInTheDocument()
    expect(screen.getByText("Home")).toBeInTheDocument()
    expect(screen.getByText("Components")).toBeInTheDocument()
    expect(screen.getByText("Breadcrumb")).toBeInTheDocument()
    const separators = screen.getAllByText("/")
    expect(separators.length).toBe(2)
  })

  it("renders custom separator prop", () => {
    render(
      <Breadcrumb separator=">">
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Current</BreadcrumbPage>
        </BreadcrumbItem>
      </Breadcrumb>
    )
    expect(screen.getByText(">")).toBeInTheDocument()
  })

  it("renders BreadcrumbSeparator component explicit usage", () => {
    render(
      <BreadcrumbSeparator>
        <span>-</span>
      </BreadcrumbSeparator>
    )
    expect(screen.getByText("-")).toBeInTheDocument()
  })
})
