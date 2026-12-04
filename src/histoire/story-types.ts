import type React from "react"

export type StoryDecorator = (Story: React.ComponentType) => React.ReactNode

export type Meta<T extends React.ElementType = React.ElementType> = Record<string, unknown> & {
  component?: T
  decorators?: StoryDecorator[]
}

type StoryProps<T> = T extends { component?: infer Component }
  ? Component extends React.ElementType
    ? React.ComponentProps<Component>
    : Record<string, unknown>
  : T extends React.ElementType
    ? React.ComponentProps<T>
    : Record<string, unknown>

export type StoryObj<T = unknown> = {
  args?: Partial<StoryProps<T>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: StoryProps<T>) => React.ReactNode
}
