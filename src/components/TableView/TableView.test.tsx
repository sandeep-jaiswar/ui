import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { TableCell, TableSection, TableView } from "./TableView"

describe("TableView", () => {
  it("renders section header, rows, subtitle, badge and footer as a list", () => {
    render(
      <TableView variant="inset">
        <TableSection header="Network" footer="Connect to a network">
          <TableCell
            title="Wi-Fi"
            subtitle="Studio_5GHz"
            detail="Home"
            badge={3}
            icon="W"
            iconBackground="#0058BC"
            accessory="disclosure"
          />
        </TableSection>
      </TableView>,
    )
    expect(screen.getByRole("heading", { name: "Network" })).toBeTruthy()
    expect(screen.getByRole("list")).toBeTruthy()
    expect(screen.getByText("Studio_5GHz")).toBeTruthy()
    expect(screen.getByText("3")).toBeTruthy()
    expect(screen.getByText("Connect to a network")).toBeTruthy()
    expect(screen.getByText("Home")).toBeTruthy()
  })

  it("makes a cell a button when onPress is provided", () => {
    const onPress = vi.fn()
    render(
      <TableView>
        <TableSection>
          <TableCell title="General" onPress={onPress} />
        </TableSection>
      </TableView>,
    )
    fireEvent.click(screen.getByRole("button", { name: "General" }))
    expect(onPress).toHaveBeenCalledTimes(1)
  })

  it("does not render a button for static cells", () => {
    render(
      <TableView variant="plain">
        <TableSection>
          <TableCell title="Version" detail="1.0" />
        </TableSection>
      </TableView>,
    )
    expect(screen.queryByRole("button")).toBeNull()
  })
})
