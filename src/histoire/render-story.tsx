import React from "react"

type StoryMeta = {
  component?: React.ElementType
}

type StoryDefinition<TArgs extends object = Record<string, unknown>> = {
  args?: Partial<TArgs>
  render?: (args: TArgs) => React.ReactNode
}

export function renderStory<TArgs extends object>(meta: StoryMeta, story: StoryDefinition<TArgs>) {
  const args = story.args ?? {}
  return story.render ? story.render(args as TArgs) : meta.component ? React.createElement(meta.component, args) : null
}

