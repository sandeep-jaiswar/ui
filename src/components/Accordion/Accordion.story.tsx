import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"

import { renderStory } from "@/histoire/render-story"

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/Accordion/Accordion"

const storyMeta = { component: Accordion }
type Story = {
  args?: Partial<React.ComponentProps<typeof Accordion>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Accordion>) => React.ReactNode
}

export const Default: Story = {
  args: {
    children: (
      <>
        <AccordionItem value="item-1">
          <AccordionTrigger>Is it accessible?</AccordionTrigger>
          <AccordionContent>
            Yes. It adheres to the WAI-ARIA design pattern, making it fully accessible to screen readers and keyboard
            users.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Why use it?</AccordionTrigger>
          <AccordionContent>
            Because it&apos;s built for speed and simplicity. It uses native CSS variables for customization and
            includes a built-in dark mode.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>Can I use it in production?</AccordionTrigger>
          <AccordionContent>Absolutely! It&apos;s production-ready and optimized for performance.</AccordionContent>
        </AccordionItem>
      </>
    ),
  },
  render: (args) => (
    <Accordion type="single" collapsible className="w-full" {...args}>
      {args.children}
    </Accordion>
  ),
}

export default function AccordionStory() {
  return (
    <Story title="Accordion" group="Components">
      <Variant title="Default">{renderStory(storyMeta, stories.Default)}</Variant>
    </Story>
  )
}
