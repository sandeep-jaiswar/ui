import { Story, Variant } from "@histoire/plugin-react"
import type React from "react"


import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage } from "@/components/Breadcrumb/Breadcrumb"
import { renderStory } from "@/histoire/render-story"

const storyMeta = { component: Breadcrumb }
type ComponentStory = {
  args?: Partial<React.ComponentProps<typeof Breadcrumb>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Breadcrumb>) => React.ReactNode
}

export const Default: ComponentStory = {
  args: {
    children: (
      <>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="/components">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </>
    ),
  },
  render: (args) => <Breadcrumb {...args}>{args.children}</Breadcrumb>,
}

export const CustomSeparator: ComponentStory = {
  args: {
    separator: ">",
    children: (
      <>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="/settings">Settings</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Profile</BreadcrumbPage>
        </BreadcrumbItem>
      </>
    ),
  },
  render: (args) => <Breadcrumb {...args}>{args.children}</Breadcrumb>,
}

export default function BreadcrumbStory() {
  return (
    <Story title="Breadcrumb" group="Components">
      <Variant title="Default">{renderStory(storyMeta, Default)}</Variant>
      <Variant title="CustomSeparator">{renderStory(storyMeta, CustomSeparator)}</Variant>
    </Story>
  )
}
