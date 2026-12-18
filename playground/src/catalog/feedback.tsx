import { useState } from "react"
import {
  ActionSheet,
  ActivityIndicator,
  Alert,
  Button,
  EmptyState,
  HUD,
  ModalSheet,
  NotificationBanner,
  PageControl,
  Popover,
  ProgressView,
} from "@sandeep-jaiswar/ui"
import type { CatalogEntry } from "./types"

function AlertInteractiveDemo({ title, message }: { title: string; message: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <div
        style={{
          width: 270,
          background: "var(--ios-color-surface)",
          border: "1px solid var(--ios-color-separator)",
          borderRadius: "var(--ios-radius-xl)",
          overflow: "hidden",
          textAlign: "center",
          boxShadow: "var(--ios-shadow-md)",
        }}
      >
        <div style={{ padding: "18px 16px 14px" }}>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{title}</div>
          <div style={{ fontSize: 13, color: "var(--ios-color-text-secondary)" }}>{message}</div>
        </div>
        <div style={{ display: "flex", borderTop: "1px solid var(--ios-color-separator)" }}>
          <button
            type="button"
            style={{
              flex: 1,
              height: 42,
              border: 0,
              background: "transparent",
              color: "var(--ios-color-tint)",
              fontWeight: 600,
              cursor: "pointer",
            }}
            onClick={() => setOpen(true)}
          >
            Cancel
          </button>
          <button
            type="button"
            style={{
              flex: 1,
              height: 42,
              border: 0,
              borderLeft: "1px solid var(--ios-color-separator)",
              background: "transparent",
              color: "var(--ios-color-destructive)",
              cursor: "pointer",
            }}
            onClick={() => setOpen(true)}
          >
            Delete
          </button>
        </div>
      </div>
      <Button variant="bordered" size="sm" onClick={() => setOpen(true)}>
        Launch Modal Portal
      </Button>
      <Alert
        open={open}
        title={title}
        message={message}
        onDismiss={() => setOpen(false)}
        actions={[
          { label: "Cancel", style: "cancel" },
          { label: "Delete", style: "destructive" },
        ]}
      />
    </div>
  )
}

export const feedbackEntries: ReadonlyArray<CatalogEntry> = [
  {
    id: "Alert",
    name: "Alert",
    category: "Feedback & Overlays",
    status: "built",
    description:
      "Modal dialog with portal rendering, Escape-to-dismiss, focus management, and semantic action buttons.",
    importStatement: 'import { Alert } from "@sandeep-jaiswar/ui"',
    defaultProps: { title: "Delete Item?", message: "This action cannot be undone." },
    controls: [
      { key: "title", label: "Title", type: "text" },
      { key: "message", label: "Message", type: "text" },
    ],
    renderPreview: (p) => <AlertInteractiveDemo title={String(p.title)} message={String(p.message)} />,
    renderOverview: () => (
      <div
        style={{
          border: "1px solid var(--ios-color-separator)",
          borderRadius: 10,
          padding: 10,
          textAlign: "center",
          fontSize: 12,
        }}
      >
        <strong>Delete Photo?</strong>
        <div style={{ color: "var(--ios-color-tint)", marginTop: 6 }}>
          Cancel · <span style={{ color: "var(--ios-color-destructive)" }}>Delete</span>
        </div>
      </div>
    ),
    variants: [
      {
        label: "2-Action Modal",
        render: () => (
          <span style={{ fontSize: 13, color: "var(--ios-color-text-secondary)" }}>
            Cancel + Destructive (portal + focus trap)
          </span>
        ),
      },
    ],
    code: (p) =>
      `<Alert\n  open={open}\n  title="${p.title}"\n  message="${p.message}"\n  onDismiss={() => setOpen(false)}\n  actions={[{ label: "Cancel", style: "cancel" }, { label: "Delete", style: "destructive" }]}\n/>`,
    tokens: [
      {
        token: "shadow.md",
        cssVar: "--ios-shadow-md",
        defaultValue: "0 8px 24px rgba(16,19,27,0.18)",
        role: "Modal elevation",
      },
    ],
  },
  {
    id: "ProgressView",
    name: "ProgressView",
    category: "Feedback & Overlays",
    status: "built",
    description: "Linear progress bar supporting determinate (0–1) and indeterminate states.",
    importStatement: 'import { ProgressView } from "@sandeep-jaiswar/ui"',
    defaultProps: { value: 65, indeterminate: false },
    controls: [
      { key: "value", label: "Percent", type: "range", min: 0, max: 100, step: 5 },
      { key: "indeterminate", label: "Indeterminate", type: "boolean" },
    ],
    renderPreview: (p) => (
      <div style={{ width: "100%", maxWidth: 280 }}>
        <ProgressView aria-label="Progress" value={p.indeterminate ? undefined : Number(p.value) / 100} />
      </div>
    ),
    renderOverview: () => <ProgressView aria-label="Overview progress" value={0.65} />,
    variants: [
      { label: "Determinate (65%)", render: () => <ProgressView aria-label="Determinate" value={0.65} /> },
      { label: "Indeterminate", render: () => <ProgressView aria-label="Indeterminate" /> },
    ],
    code: (p) =>
      p.indeterminate
        ? `<ProgressView aria-label="Progress" />`
        : `<ProgressView value={${(Number(p.value) / 100).toFixed(2)}} aria-label="Progress" />`,
    tokens: [{ token: "color.tint", cssVar: "--ios-color-tint", defaultValue: "#0058BC", role: "Progress bar fill" }],
  },
  {
    id: "ActivityIndicator",
    name: "ActivityIndicator",
    category: "Feedback & Overlays",
    status: "built",
    description: "Accessible loading spinner that announces its label to assistive technology.",
    importStatement: 'import { ActivityIndicator } from "@sandeep-jaiswar/ui"',
    defaultProps: { size: "md", color: "tint", label: "Loading..." },
    controls: [
      { key: "size", label: "Size", type: "select", options: ["sm", "md", "lg"] },
      { key: "color", label: "Color", type: "select", options: ["gray", "tint", "white"] },
      { key: "label", label: "Accessible Label", type: "text" },
    ],
    renderPreview: (p) => (
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <ActivityIndicator
          size={p.size as "sm" | "md" | "lg"}
          color={p.color as "gray" | "tint" | "white"}
          label={String(p.label)}
        />
        <span style={{ fontSize: 14, color: "var(--ios-color-text-secondary)" }}>{String(p.label)}</span>
      </div>
    ),
    renderOverview: () => (
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <ActivityIndicator color="tint" />
        <span style={{ fontSize: 13, color: "var(--ios-color-text-secondary)" }}>Loading…</span>
      </div>
    ),
    variants: [
      { label: "Tint Spinner", render: () => <ActivityIndicator color="tint" /> },
      { label: "Large Gray", render: () => <ActivityIndicator size="lg" color="gray" /> },
    ],
    code: (p) => `<ActivityIndicator size="${p.size}" color="${p.color}" label="${p.label}" />`,
    tokens: [
      {
        token: "color.textSecondary",
        cssVar: "--ios-color-text-secondary",
        defaultValue: "#414755",
        role: "Default spinner",
      },
    ],
  },
  {
    id: "PageControl",
    name: "PageControl",
    category: "Feedback & Overlays",
    status: "built",
    description: "Pagination dot indicator, optionally navigable via click or keyboard.",
    importStatement: 'import { PageControl } from "@sandeep-jaiswar/ui"',
    defaultProps: { current: 1, pages: 5 },
    controls: [
      { key: "current", label: "Active Dot", type: "number", min: 0, max: 7 },
      { key: "pages", label: "Number of Pages", type: "number", min: 2, max: 8 },
    ],
    renderPreview: (p, updateProp) => (
      <PageControl
        numberOfPages={Math.max(2, Number(p.pages))}
        currentPage={Math.min(Number(p.current), Math.max(2, Number(p.pages)) - 1)}
        onPageChange={(next) => updateProp("current", next)}
      />
    ),
    renderOverview: () => <PageControl numberOfPages={5} defaultCurrentPage={1} onPageChange={() => {}} />,
    variants: [{ label: "5 Pages", render: () => <PageControl numberOfPages={5} defaultCurrentPage={0} /> }],
    code: (p) => `<PageControl numberOfPages={${p.pages}} currentPage={${p.current}} onPageChange={setPage} />`,
    tokens: [
      {
        token: "color.textSecondary",
        cssVar: "--ios-color-text-secondary",
        defaultValue: "#414755",
        role: "Active dot",
      },
    ],
  },
  {
    id: "ActionSheet",
    name: "ActionSheet",
    category: "Feedback & Overlays",
    status: "new",
    description: "Bottom action sheet with grouped options, destructive styling, and separated Cancel button.",
    importStatement: 'import { ActionSheet } from "@sandeep-jaiswar/ui"',
    defaultProps: { title: "Share Component", cancelLabel: "Cancel" },
    controls: [
      { key: "title", label: "Header", type: "text" },
      { key: "cancelLabel", label: "Cancel Label", type: "text" },
    ],
    renderPreview: (p) => (
      <ActionSheet
        open
        portal={false}
        title={String(p.title)}
        cancelLabel={String(p.cancelLabel)}
        onDismiss={() => {}}
        actions={[{ label: "Copy JSX" }, { label: "Reset", style: "destructive" }]}
      />
    ),
    renderOverview: () => (
      <span style={{ fontSize: 12.5, color: "var(--ios-color-text-secondary)" }}>Take Photo · Choose · Cancel</span>
    ),
    variants: [
      {
        label: "Grouped + Cancel",
        render: () => (
          <ActionSheet
            open
            portal={false}
            title="Options"
            onDismiss={() => {}}
            actions={[{ label: "Duplicate" }, { label: "Delete", style: "destructive" }]}
          />
        ),
      },
    ],
    code: (p) =>
      `<ActionSheet\n  open={open}\n  title="${p.title}"\n  cancelLabel="${p.cancelLabel}"\n  onDismiss={() => setOpen(false)}\n  actions={[{ label: "Copy JSX" }, { label: "Reset", style: "destructive" }]}\n/>`,
    tokens: [
      {
        token: "color.overlay",
        cssVar: "--ios-color-overlay",
        defaultValue: "rgba(16,19,27,0.45)",
        role: "Backdrop scrim",
      },
    ],
  },
  {
    id: "ModalSheet",
    name: "ModalSheet",
    category: "Feedback & Overlays",
    status: "new",
    description: "Page-sheet modal container with built-in Cancel / Title / Done bar and optional footer.",
    importStatement: 'import { ModalSheet } from "@sandeep-jaiswar/ui"',
    defaultProps: { title: "New Preset", size: "sm" },
    controls: [
      { key: "title", label: "Title", type: "text" },
      { key: "size", label: "Size", type: "select", options: ["sm", "md", "lg"] },
    ],
    renderPreview: (p) => (
      <ModalSheet open portal={false} title={String(p.title)} size={p.size as "sm" | "md" | "lg"} onDismiss={() => {}}>
        <div style={{ fontSize: 13, color: "var(--ios-color-text-secondary)" }}>
          Modal sheet body content with configurable header and footer slots.
        </div>
      </ModalSheet>
    ),
    renderOverview: () => (
      <span style={{ fontSize: 12.5, color: "var(--ios-color-text-secondary)" }}>Cancel · New Event · Done</span>
    ),
    variants: [
      {
        label: "Page Sheet",
        render: () => (
          <ModalSheet open portal={false} title="Edit Profile" size="sm" onDismiss={() => {}}>
            <span style={{ fontSize: 13, color: "var(--ios-color-text-secondary)" }}>Sheet body</span>
          </ModalSheet>
        ),
      },
    ],
    code: (p) => `<ModalSheet open={open} title="${p.title}" size="${p.size}" onDismiss={close}>\n  ...\n</ModalSheet>`,
    tokens: [{ token: "radius.lg", cssVar: "--ios-radius-lg", defaultValue: "10px", role: "Sheet corner radius" }],
  },
  {
    id: "NotificationBanner",
    name: "NotificationBanner",
    category: "Feedback & Overlays",
    status: "new",
    description: "Slide-down notification banner for non-blocking system or app feedback.",
    importStatement: 'import { NotificationBanner } from "@sandeep-jaiswar/ui"',
    defaultProps: { title: "Theme Saved", body: "Tokens exported to CSS.", tone: "dark" },
    controls: [
      { key: "title", label: "Title", type: "text" },
      { key: "body", label: "Message", type: "text" },
      { key: "tone", label: "Tone", type: "select", options: ["dark", "tint", "success", "warning", "destructive"] },
    ],
    renderPreview: (p) => (
      <div style={{ width: "100%", maxWidth: 340 }}>
        <NotificationBanner
          open
          title={String(p.title)}
          message={String(p.body)}
          tone={p.tone as "dark" | "tint" | "success" | "warning" | "destructive"}
          onDismiss={() => {}}
        />
      </div>
    ),
    renderOverview: () => <NotificationBanner open title="Theme tokens updated" tone="dark" />,
    variants: [
      {
        label: "Dark Banner",
        render: () => <NotificationBanner open title="Theme Saved" message="CSS exported." tone="dark" />,
      },
      {
        label: "Success Banner",
        render: () => <NotificationBanner open title="Build Passed" message="25 stylesheets emitted." tone="success" />,
      },
    ],
    code: (p) =>
      `<NotificationBanner open={open} title="${p.title}" message="${p.body}" tone="${p.tone}" onDismiss={close} />`,
    tokens: [
      {
        token: "color.bannerBackground",
        cssVar: "--ios-color-banner-background",
        defaultValue: "#181C23",
        role: "Dark banner fill",
      },
    ],
  },
  {
    id: "HUD",
    name: "HUD",
    category: "Feedback & Overlays",
    status: "new",
    description: "Translucent rounded-square status overlay for brief confirmations or loading.",
    importStatement: 'import { HUD } from "@sandeep-jaiswar/ui"',
    defaultProps: { label: "Copied", icon: "check" },
    controls: [
      { key: "label", label: "Label", type: "text" },
      { key: "icon", label: "Icon", type: "select", options: ["check", "error", "spinner"] },
    ],
    renderPreview: (p) => <HUD open icon={p.icon as "check" | "error" | "spinner"} label={String(p.label)} />,
    renderOverview: () => <HUD open icon="check" label="Saved" />,
    variants: [
      { label: "Success Checkmark", render: () => <HUD open icon="check" label="Copied" /> },
      { label: "Loading Spinner", render: () => <HUD open icon="spinner" label="Syncing" /> },
    ],
    code: (p) => `<HUD open={open} icon="${p.icon}" label="${p.label}" />`,
    tokens: [
      {
        token: "color.hudBackground",
        cssVar: "--ios-color-hud-background",
        defaultValue: "rgba(24,28,35,0.9)",
        role: "HUD fill",
      },
    ],
  },
  {
    id: "Popover",
    name: "Popover",
    category: "Feedback & Overlays",
    status: "new",
    description: "Floating context menu with hairline dividers, keyboard navigation and shortcuts.",
    importStatement: 'import { Popover } from "@sandeep-jaiswar/ui"',
    defaultProps: {},
    controls: [],
    renderPreview: () => (
      <Popover
        open
        items={[
          { label: "Duplicate", shortcut: "⌘D" },
          { label: "Rename", shortcut: "⌘R" },
          { label: "Delete", shortcut: "⌫", destructive: true },
        ]}
      />
    ),
    renderOverview: () => (
      <span style={{ fontSize: 12.5, color: "var(--ios-color-text-secondary)" }}>Duplicate ⌘D · Delete ⌫</span>
    ),
    variants: [
      {
        label: "Menu Items",
        render: () => (
          <Popover
            open
            items={[
              { label: "Duplicate", shortcut: "⌘D" },
              { label: "Delete", shortcut: "⌫", destructive: true },
            ]}
          />
        ),
      },
    ],
    code: () =>
      `<Popover\n  trigger={<Button>Actions</Button>}\n  items={[{ label: "Duplicate", shortcut: "⌘D" }, { label: "Delete", destructive: true }]}\n/>`,
    tokens: [
      {
        token: "shadow.md",
        cssVar: "--ios-shadow-md",
        defaultValue: "0 8px 24px rgba(16,19,27,0.18)",
        role: "Popover shadow",
      },
    ],
  },
  {
    id: "EmptyState",
    name: "EmptyState",
    category: "Feedback & Overlays",
    status: "new",
    description: "Centered empty-data placeholder with icon, title, description, and primary/secondary CTAs.",
    importStatement: 'import { EmptyState } from "@sandeep-jaiswar/ui"',
    defaultProps: {
      title: "No Saved Presets",
      description: "Create a token preset to see it listed here.",
      compact: false,
    },
    controls: [
      { key: "title", label: "Title", type: "text" },
      { key: "description", label: "Description", type: "text" },
      { key: "compact", label: "Compact", type: "boolean" },
    ],
    renderPreview: (p) => (
      <EmptyState
        title={String(p.title)}
        description={String(p.description)}
        compact={Boolean(p.compact)}
        action={
          <Button variant="filled" size="sm">
            Create Preset
          </Button>
        }
      />
    ),
    renderOverview: () => (
      <EmptyState
        compact
        title="No Presets"
        description="Zero-data placeholder card."
        action={
          <Button variant="filled" size="sm">
            Create
          </Button>
        }
      />
    ),
    variants: [
      {
        label: "With Primary CTA",
        render: () => (
          <EmptyState
            compact
            title="No Items"
            description="Add an item to get started."
            action={
              <Button variant="filled" size="sm">
                Add Item
              </Button>
            }
          />
        ),
      },
    ],
    code: (p) =>
      `<EmptyState\n  title="${p.title}"\n  description="${p.description}"${p.compact ? "\n  compact" : ""}\n  action={<Button variant="filled">Create Preset</Button>}\n/>`,
    tokens: [{ token: "space.lg", cssVar: "--ios-space-lg", defaultValue: "16px", role: "Content spacing" }],
  },
]
