import { Story, Variant } from "@histoire/plugin-react"
import { renderStory } from "@/histoire/render-story"
import type React from "react"

import { renderStory } from "@/histoire/render-story"

import { Button } from "@/components/Button/index"

const storyMeta = { component: Button }
type Story = {
  args?: Partial<React.ComponentProps<typeof Button>>
  name?: string
  parameters?: Record<string, unknown>
  render?: (args: React.ComponentProps<typeof Button>) => React.ReactNode
}

const Row = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>{children}</div>
)

const Stack = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "grid", gap: 12 }}>{children}</div>
)

const Icon = ({ label }: { label: string }) => (
  <span aria-hidden="true" style={{ display: "inline-flex", width: 16, justifyContent: "center" }}>
    {label}
  </span>
)

export const Primary: Story = {
  args: {
    children: "Primary Button",
    intent: "primary",
    variant: "solid",
  },
}

export const Secondary: Story = {
  args: {
    children: "Secondary",
    intent: "secondary",
    variant: "outline",
  },
}

export const WithOnClick: Story = {
  args: {
    children: "Click Me",
    onClick: () => alert("clicked"),
  },
}

export const IntentMatrix: Story = {
  name: "Intent × Variant",
  parameters: {
    docs: {
      description: {
        story: "Canonical matrix: intent (meaning) × variant (visual treatment).",
      },
    },
  },
  render: (args) => {
    const intents = ["primary", "secondary", "tertiary", "danger", "success", "warning"] as const
    const variants = ["solid", "outline", "ghost", "link"] as const

    return (
      <Stack>
        {variants.map((variant) => (
          <div key={variant}>
            <div style={{ fontWeight: 600, marginBottom: 8 }}>{variant}</div>
            <Row>
              {intents.map((intent) => (
                <Button key={`${variant}-${intent}`} {...args} intent={intent} variant={variant}>
                  {intent}
                </Button>
              ))}
            </Row>
          </div>
        ))}
      </Stack>
    )
  },
}

export const Sizes: Story = {
  parameters: {
    docs: {
      description: {
        story: "Size variants control density. UX rule: don’t mix sizes within the same action group.",
      },
    },
  },
  render: (args) => {
    const sizes = ["xs", "sm", "md", "lg", "xl"] as const
    return (
      <Row>
        {sizes.map((size) => (
          <Button key={size} {...args} size={size}>
            {size}
          </Button>
        ))}
      </Row>
    )
  },
}

export const Shapes: Story = {
  parameters: {
    docs: {
      description: {
        story: "Shape variants are intentionally minimal: rounded (default), pill, square (icon-only).",
      },
    },
  },
  render: (args) => (
    <Row>
      <Button {...args} shape="rounded">
        Rounded
      </Button>
      <Button {...args} shape="pill">
        Pill
      </Button>
      <Button {...args} shape="square" aria-label="Settings" title="Settings" leadingIcon={<Icon label="⚙" />} />
    </Row>
  ),
}

export const States: Story = {
  parameters: {
    docs: {
      description: {
        story: "Mandatory states: default, hover/active/focus-visible, disabled, loading.",
      },
    },
  },
  render: (args) => (
    <Row>
      <Button {...args}>Default</Button>
      <Button {...args} disabled>
        Disabled
      </Button>
      <Button {...args} loading>
        Loading
      </Button>
    </Row>
  ),
}

export const Icons: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Content variants: leading icon, trailing icon, and icon-only (requires aria-label + recommended title tooltip).",
      },
    },
  },
  render: (args) => (
    <Row>
      <Button {...args} leadingIcon={<Icon label="←" />}>
        Back
      </Button>
      <Button {...args} trailingIcon={<Icon label="→" />}>
        Continue
      </Button>
      <Button {...args} shape="square" aria-label="Open menu" title="Open menu" leadingIcon={<Icon label="≡" />} />
    </Row>
  ),
}

export default function ButtonStory() {
  return (
    <Story title="Button" group="Components">
      <Variant title="Primary">{renderStory(storyMeta, stories.Primary)}</Variant>
      <Variant title="Secondary">{renderStory(storyMeta, stories.Secondary)}</Variant>
      <Variant title="WithOnClick">{renderStory(storyMeta, stories.WithOnClick)}</Variant>
      <Variant title="IntentMatrix">{renderStory(storyMeta, stories.IntentMatrix)}</Variant>
      <Variant title="Sizes">{renderStory(storyMeta, stories.Sizes)}</Variant>
      <Variant title="Shapes">{renderStory(storyMeta, stories.Shapes)}</Variant>
      <Variant title="States">{renderStory(storyMeta, stories.States)}</Variant>
      <Variant title="Icons">{renderStory(storyMeta, stories.Icons)}</Variant>
    </Story>
  )
}
