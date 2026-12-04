import { Story, Variant } from "@histoire/plugin-react"
import type React from "react"


import { Button } from "@/components/Button"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/Drawer/Drawer"
import { renderStory } from "@/histoire/render-story"

const storyMeta = { component: Drawer }
type ComponentStory = {
  args?: Partial<React.ComponentProps<typeof Drawer>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Drawer>) => React.ReactNode
}

export const Default: ComponentStory = {
  args: {
    children: (
      <>
        <DrawerTrigger asChild>
          <Button variant="outline">Open Drawer</Button>
        </DrawerTrigger>
        <DrawerContent>
          This is the drawer content. It&apos;s accessible and animated.
          <DrawerHeader>
            <DrawerTitle>Edit Profile</DrawerTitle>
            <DrawerDescription>Make changes to your profile here. Click save when you&apos;re done.</DrawerDescription>
          </DrawerHeader>
          <div className="p-4">
            <p>Profile content...</p>
          </div>
          <DrawerFooter>
            <Button>Save changes</Button>
          </DrawerFooter>
        </DrawerContent>
      </>
    ),
  },
  render: (args) => <Drawer {...args}>{args.children}</Drawer>,
}

export const TopSide: ComponentStory = {
  args: {
    children: (
      <>
        <DrawerTrigger asChild>
          <Button variant="outline">Open Top Drawer</Button>
        </DrawerTrigger>
        <DrawerContent side="top">
          <DrawerHeader>
            <DrawerTitle>Notifications</DrawerTitle>
          </DrawerHeader>
          <div className="p-4">
            <p>You have new messages.</p>
          </div>
        </DrawerContent>
      </>
    ),
  },
  render: (args) => <Drawer {...args}>{args.children}</Drawer>,
}

export default function DrawerStory() {
  return (
    <Story title="Drawer" group="Components">
      <Variant title="Default">{renderStory(storyMeta, Default)}</Variant>
      <Variant title="TopSide">{renderStory(storyMeta, TopSide)}</Variant>
    </Story>
  )
}
