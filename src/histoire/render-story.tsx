import React from "react"

type StoryMeta = {
  component?: React.ElementType
}

type StoryDefinition = {
  args?: Record<string, unknown>
  render?: (args: Record<string, unknown>) => React.ReactNode
}

export function renderStory(meta: StoryMeta, story: StoryDefinition) {
  const args = story.args ?? {}
  return story.render ? story.render(args) : meta.component ? React.createElement(meta.component, args) : null
}

