import { Button, SegmentedControl, Toolbar, ToolbarItem } from "@sandeep-jaiswar/ui"
import type { CatalogEntry } from "./types"

export const actionEntries: ReadonlyArray<CatalogEntry> = [
  {
    id: "Button",
    name: "Button",
    category: "Actions",
    status: "improved",
    description:
      "Primary call-to-action primitive supporting filled, bordered, plain, and destructive styles, plus loading, leading/trailing icons, and pill shapes.",
    importStatement: 'import { Button } from "@sandeep-jaiswar/ui"',
    defaultProps: {
      variant: "filled",
      size: "md",
      label: "Save Changes",
      loading: false,
      pill: false,
      disabled: false,
      fullWidth: false,
    },
    controls: [
      { key: "variant", label: "Variant", type: "select", options: ["filled", "bordered", "plain", "destructive"] },
      { key: "size", label: "Size", type: "select", options: ["sm", "md", "lg"] },
      { key: "label", label: "Label", type: "text" },
      { key: "loading", label: "Loading", type: "boolean" },
      { key: "pill", label: "Pill Shape", type: "boolean" },
      { key: "fullWidth", label: "Full Width", type: "boolean" },
      { key: "disabled", label: "Disabled", type: "boolean" },
    ],
    renderPreview: (p) => (
      <Button
        variant={p.variant as "filled" | "bordered" | "plain" | "destructive"}
        size={p.size as "sm" | "md" | "lg"}
        shape={p.pill ? "pill" : "default"}
        loading={Boolean(p.loading)}
        disabled={Boolean(p.disabled)}
        fullWidth={Boolean(p.fullWidth)}
      >
        {String(p.label)}
      </Button>
    ),
    renderOverview: () => (
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <Button variant="filled" size="sm">
          Filled
        </Button>
        <Button variant="bordered" size="sm">
          Bordered
        </Button>
        <Button variant="destructive" size="sm">
          Delete
        </Button>
      </div>
    ),
    variants: [
      { label: "Filled", render: () => <Button variant="filled">Continue</Button> },
      { label: "Bordered", render: () => <Button variant="bordered">Cancel</Button> },
      { label: "Plain", render: () => <Button variant="plain">Learn more</Button> },
      { label: "Destructive", render: () => <Button variant="destructive">Delete</Button> },
      {
        label: "Loading (Improved)",
        render: () => (
          <Button variant="filled" loading>
            Saving…
          </Button>
        ),
      },
      {
        label: "Pill (Improved)",
        render: () => (
          <Button variant="bordered" shape="pill">
            + Add Item
          </Button>
        ),
      },
    ],
    code: (p) =>
      `<Button variant="${p.variant}" size="${p.size}"${p.loading ? " loading" : ""}${p.pill ? ' shape="pill"' : ""}${p.fullWidth ? " fullWidth" : ""}${p.disabled ? " disabled" : ""}>\n  ${p.label}\n</Button>`,
    tokens: [
      { token: "color.tint", cssVar: "--ios-color-tint", defaultValue: "#0058BC", role: "Filled bg & bordered text" },
      {
        token: "size.touchTarget",
        cssVar: "--ios-size-touch-target",
        defaultValue: "44px",
        role: "Minimum hit target",
      },
    ],
  },
  {
    id: "SegmentedControl",
    name: "SegmentedControl",
    category: "Actions",
    status: "built",
    description: "Mutually exclusive horizontal selector with keyboard arrow navigation.",
    importStatement: 'import { SegmentedControl } from "@sandeep-jaiswar/ui"',
    defaultProps: { selected: "week" },
    controls: [{ key: "selected", label: "Active", type: "select", options: ["day", "week", "month"] }],
    renderPreview: (p, updateProp) => (
      <div style={{ width: "100%", maxWidth: 320 }}>
        <SegmentedControl
          aria-label="Range"
          value={String(p.selected)}
          onValueChange={(v) => updateProp("selected", v)}
          options={[
            { value: "day", label: "Day" },
            { value: "week", label: "Week" },
            { value: "month", label: "Month" },
          ]}
        />
      </div>
    ),
    renderOverview: () => (
      <SegmentedControl
        aria-label="Overview range"
        defaultValue="day"
        options={[
          { value: "day", label: "Day" },
          { value: "week", label: "Week" },
          { value: "month", label: "Month" },
        ]}
      />
    ),
    variants: [
      {
        label: "3 Segments",
        render: () => (
          <SegmentedControl
            aria-label="3 options"
            defaultValue="day"
            options={[
              { value: "day", label: "Day" },
              { value: "week", label: "Week" },
              { value: "month", label: "Month" },
            ]}
          />
        ),
      },
      {
        label: "2 Segments",
        render: () => (
          <SegmentedControl
            aria-label="2 options"
            defaultValue="list"
            options={[
              { value: "list", label: "List" },
              { value: "grid", label: "Grid" },
            ]}
          />
        ),
      },
    ],
    code: (p) =>
      `<SegmentedControl\n  aria-label="Range"\n  value="${p.selected}"\n  options={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }, { value: "month", label: "Month" }]}\n  onValueChange={setValue}\n/>`,
    tokens: [
      { token: "color.tint", cssVar: "--ios-color-tint", defaultValue: "#0058BC", role: "Border & active fill" },
    ],
  },
  {
    id: "Toolbar",
    name: "Toolbar",
    category: "Actions",
    status: "new",
    description: "44px bottom or top action bar with evenly spaced tinted and destructive actions.",
    importStatement: 'import { Toolbar, ToolbarItem } from "@sandeep-jaiswar/ui"',
    defaultProps: { bordered: true, position: "bottom" },
    controls: [
      { key: "bordered", label: "Hairline Border", type: "boolean" },
      { key: "position", label: "Position", type: "select", options: ["bottom", "top"] },
    ],
    renderPreview: (p) => (
      <div style={{ width: "100%", maxWidth: 340 }}>
        <Toolbar bordered={Boolean(p.bordered)} position={p.position as "bottom" | "top"}>
          <ToolbarItem label="Share" />
          <ToolbarItem label="Bookmark" />
          <ToolbarItem label="Edit" />
          <ToolbarItem label="Delete" destructive />
        </Toolbar>
      </div>
    ),
    renderOverview: () => (
      <Toolbar>
        <ToolbarItem label="Share" />
        <ToolbarItem label="Edit" />
        <ToolbarItem label="Delete" destructive />
      </Toolbar>
    ),
    variants: [
      {
        label: "Default 4-Action",
        render: () => (
          <Toolbar>
            <ToolbarItem label="Share" />
            <ToolbarItem label="Bookmark" />
            <ToolbarItem label="Edit" />
            <ToolbarItem label="Delete" destructive />
          </Toolbar>
        ),
      },
    ],
    code: (p) =>
      `<Toolbar bordered={${p.bordered}} position="${p.position}">\n  <ToolbarItem label="Share" />\n  <ToolbarItem label="Bookmark" />\n  <ToolbarItem label="Delete" destructive />\n</Toolbar>`,
    tokens: [{ token: "size.toolbar", cssVar: "--ios-size-toolbar", defaultValue: "44px", role: "Bar height" }],
  },
]
