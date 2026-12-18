import { Picker, SearchBar, Slider, Stepper, Switch, TextField } from "@sandeep-jaiswar/ui"
import type { CatalogEntry } from "./types"

export const inputEntries: ReadonlyArray<CatalogEntry> = [
  {
    id: "Switch",
    name: "Switch",
    category: "Inputs & Forms",
    status: "built",
    description: "Accessible binary toggle (`role='switch'`) supporting controlled and uncontrolled states.",
    importStatement: 'import { Switch } from "@sandeep-jaiswar/ui"',
    defaultProps: { checked: true, disabled: false },
    controls: [
      { key: "checked", label: "Checked", type: "boolean" },
      { key: "disabled", label: "Disabled", type: "boolean" },
    ],
    renderPreview: (p, updateProp) => (
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Switch
          aria-label="Wi-Fi"
          checked={Boolean(p.checked)}
          disabled={Boolean(p.disabled)}
          onCheckedChange={(v) => updateProp("checked", v)}
        />
        <span style={{ fontSize: 14 }}>{p.checked ? "On" : "Off"}</span>
      </div>
    ),
    renderOverview: () => <Switch aria-label="Sample switch" defaultChecked />,
    variants: [
      { label: "On", render: () => <Switch aria-label="On" defaultChecked /> },
      { label: "Off", render: () => <Switch aria-label="Off" /> },
      { label: "Disabled", render: () => <Switch aria-label="Disabled" defaultChecked disabled /> },
    ],
    code: (p) =>
      `<Switch checked={${p.checked}}${p.disabled ? " disabled" : ""} onCheckedChange={setChecked} aria-label="Toggle" />`,
    tokens: [
      { token: "color.success", cssVar: "--ios-color-success", defaultValue: "#15803D", role: "Active track fill" },
    ],
  },
  {
    id: "Slider",
    name: "Slider",
    category: "Inputs & Forms",
    status: "built",
    description: "Continuous value range input with native keyboard and accessibility support.",
    importStatement: 'import { Slider } from "@sandeep-jaiswar/ui"',
    defaultProps: { value: 60, disabled: false },
    controls: [
      { key: "value", label: "Value", type: "range", min: 0, max: 100, step: 5 },
      { key: "disabled", label: "Disabled", type: "boolean" },
    ],
    renderPreview: (p, updateProp) => (
      <div style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", maxWidth: 280 }}>
        <Slider
          aria-label="Volume"
          value={Number(p.value)}
          disabled={Boolean(p.disabled)}
          onValueChange={(v) => updateProp("value", v)}
        />
        <span style={{ fontSize: 13, minWidth: 36 }}>{p.value}%</span>
      </div>
    ),
    renderOverview: () => <Slider aria-label="Overview slider" defaultValue={60} />,
    variants: [
      { label: "Default", render: () => <Slider aria-label="Default slider" defaultValue={50} /> },
      { label: "Disabled", render: () => <Slider aria-label="Disabled slider" defaultValue={40} disabled /> },
    ],
    code: (p) =>
      `<Slider value={${p.value}}${p.disabled ? " disabled" : ""} onValueChange={setValue} min={0} max={100} aria-label="Volume" />`,
    tokens: [{ token: "color.tint", cssVar: "--ios-color-tint", defaultValue: "#0058BC", role: "Active track fill" }],
  },
  {
    id: "Stepper",
    name: "Stepper",
    category: "Inputs & Forms",
    status: "built",
    description: "Small integer adjustment control clamped to min and max bounds.",
    importStatement: 'import { Stepper } from "@sandeep-jaiswar/ui"',
    defaultProps: { value: 2, min: 0, max: 10, disabled: false },
    controls: [
      { key: "value", label: "Current Value", type: "number", min: 0, max: 10 },
      { key: "disabled", label: "Disabled", type: "boolean" },
    ],
    renderPreview: (p, updateProp) => (
      <Stepper
        aria-label="Quantity"
        value={Number(p.value)}
        min={Number(p.min)}
        max={Number(p.max)}
        disabled={Boolean(p.disabled)}
        onValueChange={(v) => updateProp("value", v)}
      />
    ),
    renderOverview: () => <Stepper aria-label="Overview stepper" defaultValue={2} min={0} max={10} />,
    variants: [
      { label: "Default", render: () => <Stepper aria-label="Qty" defaultValue={2} min={0} max={10} /> },
      { label: "At Minimum", render: () => <Stepper aria-label="Min" defaultValue={0} min={0} max={10} /> },
    ],
    code: (p) =>
      `<Stepper value={${p.value}} min={0} max={10}${p.disabled ? " disabled" : ""} onValueChange={setValue} aria-label="Quantity" />`,
    tokens: [{ token: "color.tint", cssVar: "--ios-color-tint", defaultValue: "#0058BC", role: "+/- symbol color" }],
  },
  {
    id: "SearchBar",
    name: "SearchBar",
    category: "Inputs & Forms",
    status: "built",
    description: "Search input with clear button and Cancel action while focused.",
    importStatement: 'import { SearchBar } from "@sandeep-jaiswar/ui"',
    defaultProps: { placeholder: "Search components...", cancelable: true, value: "" },
    controls: [
      { key: "placeholder", label: "Placeholder", type: "text" },
      { key: "cancelable", label: "Show Cancel on Focus", type: "boolean" },
    ],
    renderPreview: (p, updateProp) => (
      <div style={{ width: "100%", maxWidth: 320 }}>
        <SearchBar
          placeholder={String(p.placeholder)}
          cancelable={Boolean(p.cancelable)}
          value={String(p.value)}
          onValueChange={(v) => updateProp("value", v)}
        />
      </div>
    ),
    renderOverview: () => <SearchBar placeholder="Search components…" />,
    variants: [
      { label: "Cancelable", render: () => <SearchBar placeholder="Search…" /> },
      { label: "With Value", render: () => <SearchBar defaultValue="Button" cancelable={false} /> },
    ],
    code: (p) =>
      `<SearchBar placeholder="${p.placeholder}" cancelable={${p.cancelable}} value={query} onValueChange={setQuery} />`,
    tokens: [
      { token: "color.fill", cssVar: "--ios-color-fill", defaultValue: "#E6E8F3", role: "Search field background" },
    ],
  },
  {
    id: "TextField",
    name: "TextField",
    category: "Inputs & Forms",
    status: "new",
    description:
      "Form input matching grouped hairlines, with inline or stacked label, clear button, helper copy and validation error state.",
    importStatement: 'import { TextField } from "@sandeep-jaiswar/ui"',
    defaultProps: {
      label: "Email",
      placeholder: "you@company.com",
      layout: "inline",
      error: false,
      value: "",
    },
    controls: [
      { key: "label", label: "Label", type: "text" },
      { key: "placeholder", label: "Placeholder", type: "text" },
      { key: "layout", label: "Layout", type: "select", options: ["inline", "stacked"] },
      { key: "error", label: "Error State", type: "boolean" },
    ],
    renderPreview: (p, updateProp) => (
      <div style={{ width: "100%", maxWidth: 340 }}>
        <TextField
          label={String(p.label)}
          placeholder={String(p.placeholder)}
          layout={p.layout as "inline" | "stacked"}
          value={String(p.value)}
          onValueChange={(v) => updateProp("value", v)}
          error={p.error ? "Please enter a valid email address." : undefined}
        />
      </div>
    ),
    renderOverview: () => <TextField label="Email" defaultValue="you@company.com" />,
    variants: [
      { label: "Inline Label", render: () => <TextField label="Name" defaultValue="Sandeep" /> },
      {
        label: "Stacked + Helper",
        render: () => <TextField label="Workspace" layout="stacked" helperText="Used in URLs" placeholder="acme" />,
      },
      {
        label: "Error State",
        render: () => <TextField label="Email" defaultValue="bad@" error="Invalid email address" />,
      },
    ],
    code: (p) =>
      `<TextField label="${p.label}" layout="${p.layout}" placeholder="${p.placeholder}"${p.error ? ' error="Please enter a valid email address."' : ""} />`,
    tokens: [
      {
        token: "color.destructive",
        cssVar: "--ios-color-destructive",
        defaultValue: "#BA1A1A",
        role: "Validation error border & text",
      },
    ],
  },
  {
    id: "Picker",
    name: "Picker",
    category: "Inputs & Forms",
    status: "new",
    description: "Wheel-style selector with hairline selection band and keyboard arrow navigation.",
    importStatement: 'import { Picker } from "@sandeep-jaiswar/ui"',
    defaultProps: { selected: "Medium", disabled: false },
    controls: [
      { key: "selected", label: "Selected", type: "select", options: ["Small", "Medium", "Large"] },
      { key: "disabled", label: "Disabled", type: "boolean" },
    ],
    renderPreview: (p, updateProp) => (
      <div style={{ width: 220 }}>
        <Picker
          aria-label="Size"
          options={["Small", "Medium", "Large"]}
          value={String(p.selected)}
          disabled={Boolean(p.disabled)}
          onValueChange={(v) => updateProp("selected", v)}
        />
      </div>
    ),
    renderOverview: () => (
      <Picker aria-label="Overview picker" options={["Small", "Medium", "Large"]} defaultValue="Medium" />
    ),
    variants: [
      {
        label: "Single Column",
        render: () => (
          <Picker aria-label="Picker options" options={["Small", "Medium", "Large"]} defaultValue="Medium" />
        ),
      },
    ],
    code: (p) =>
      `<Picker aria-label="Size" value="${p.selected}" options={["Small", "Medium", "Large"]}${p.disabled ? " disabled" : ""} onValueChange={setVal} />`,
    tokens: [
      {
        token: "color.separator",
        cssVar: "--ios-color-separator",
        defaultValue: "#C1C6D7",
        role: "Selection band hairlines",
      },
    ],
  },
]
