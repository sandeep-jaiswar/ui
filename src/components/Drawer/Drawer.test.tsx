import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { Button } from "@/components/Button"
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  DrawerHeader,
  DrawerFooter,
} from "@/components/Drawer/Drawer"

describe("Drawer", () => {
  it("opens and closes", async () => {
    render(
      <Drawer>
        <DrawerTrigger>Open Drawer</DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>My Drawer</DrawerTitle>
            <DrawerDescription>This is a drawer.</DrawerDescription>
          </DrawerHeader>
          <div>Body Content</div>
          <DrawerFooter>Footer</DrawerFooter>
        </DrawerContent>
      </Drawer>
    )

    expect(screen.queryByText("My Drawer")).not.toBeInTheDocument()

    fireEvent.click(screen.getByText("Open Drawer"))

    await waitFor(() => {
      expect(screen.getByText("My Drawer")).toBeInTheDocument()
      expect(screen.getByText("Body Content")).toBeInTheDocument()
      expect(screen.getByText("Footer")).toBeInTheDocument()
    })
  })

  it("renders with different sides", async () => {
    render(
      <Drawer open={true}>
        <DrawerContent side="left" data-testid="drawer-content">
          Left Drawer
        </DrawerContent>
      </Drawer>
    )
    const content = screen.getByTestId("drawer-content")
    expect(content).toHaveAttribute("data-side", "left")
  })

  it("supports composing the trigger with asChild", () => {
    render(
      <Drawer>
        <DrawerTrigger asChild>
          <Button data-testid="trigger">Open Drawer</Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerTitle>My Drawer</DrawerTitle>
        </DrawerContent>
      </Drawer>
    )

    const trigger = screen.getByTestId("trigger")
    expect(trigger.tagName).toBe("BUTTON")
    expect(trigger).toHaveAttribute("aria-haspopup", "dialog")

    fireEvent.click(trigger)
    expect(screen.getByRole("dialog")).toHaveAttribute("aria-labelledby")
  })
})
