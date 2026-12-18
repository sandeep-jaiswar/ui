import {
  Accordion,
  Avatar,
  Badge,
  Button,
  NavigationBar,
  TabBar,
  TableCell,
  TableSection,
  TableView,
} from "@sandeep-jaiswar/ui"
import type { CatalogEntry } from "./types"

const tabIcon = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="12" cy="12" r="8" />
  </svg>
)

export const navigationEntries: ReadonlyArray<CatalogEntry> = [
  {
    id: "NavigationBar",
    name: "NavigationBar",
    category: "Navigation & Data",
    status: "built",
    description:
      "Top navigation bar with optional back button, leading/trailing action slots, and configurable heading level.",
    importStatement: 'import { NavigationBar } from "@sandeep-jaiswar/ui"',
    defaultProps: { title: "Settings", showBack: true, showRight: true },
    controls: [
      { key: "title", label: "Title", type: "text" },
      { key: "showBack", label: "Back Button", type: "boolean" },
      { key: "showRight", label: "Right Action", type: "boolean" },
    ],
    renderPreview: (p) => (
      <div style={{ width: "100%", maxWidth: 360 }}>
        <NavigationBar
          title={String(p.title)}
          headingLevel={3}
          onBack={p.showBack ? () => {} : undefined}
          rightAction={
            p.showRight ? (
              <Button variant="plain" size="sm">
                Edit
              </Button>
            ) : undefined
          }
        />
      </div>
    ),
    renderOverview: () => (
      <NavigationBar
        title="Title"
        headingLevel={3}
        onBack={() => {}}
        rightAction={
          <Button variant="plain" size="sm">
            Edit
          </Button>
        }
      />
    ),
    variants: [
      {
        label: "With Back & Trailing",
        render: () => (
          <NavigationBar
            title="Details"
            headingLevel={3}
            onBack={() => {}}
            rightAction={
              <Button variant="plain" size="sm">
                Edit
              </Button>
            }
          />
        ),
      },
      {
        label: "Root Level",
        render: () => (
          <NavigationBar
            title="Home"
            headingLevel={3}
            rightAction={
              <Button variant="plain" size="sm">
                +
              </Button>
            }
          />
        ),
      },
    ],
    code: (p) =>
      `<NavigationBar\n  title="${p.title}"${p.showBack ? '\n  backLabel="Back"\n  onBack={() => {}}' : ""}${p.showRight ? '\n  rightAction={<Button variant="plain">Edit</Button>}' : ""}\n/>`,
    tokens: [
      { token: "size.navBar", cssVar: "--ios-size-nav-bar", defaultValue: "44px", role: "Header height" },
      { token: "color.navBar", cssVar: "--ios-color-nav-bar", defaultValue: "#F1F3FE", role: "Bar surface" },
    ],
  },
  {
    id: "TabBar",
    name: "TabBar",
    category: "Navigation & Data",
    status: "built",
    description: "Bottom tab navigation with active tint, `aria-current`, and notification badge counts.",
    importStatement: 'import { TabBar } from "@sandeep-jaiswar/ui"',
    defaultProps: { active: "controls", showBadge: true },
    controls: [
      { key: "active", label: "Active Tab", type: "select", options: ["controls", "lists", "feedback"] },
      { key: "showBadge", label: "Show Badge", type: "boolean" },
    ],
    renderPreview: (p, updateProp) => (
      <div style={{ width: "100%", maxWidth: 360 }}>
        <TabBar
          value={String(p.active)}
          onValueChange={(v) => updateProp("active", v)}
          items={[
            { id: "controls", label: "Controls", icon: tabIcon },
            { id: "lists", label: "Lists", icon: tabIcon, badge: p.showBadge ? 3 : undefined },
            { id: "feedback", label: "Feedback", icon: tabIcon },
          ]}
        />
      </div>
    ),
    renderOverview: () => (
      <TabBar
        defaultValue="controls"
        items={[
          { id: "controls", label: "Controls", icon: tabIcon },
          { id: "lists", label: "Lists", icon: tabIcon, badge: 3 },
          { id: "feedback", label: "Feedback", icon: tabIcon },
        ]}
      />
    ),
    variants: [
      {
        label: "3 Tabs + Badge",
        render: () => (
          <TabBar
            defaultValue="controls"
            items={[
              { id: "controls", label: "Controls", icon: tabIcon },
              { id: "lists", label: "Lists", icon: tabIcon, badge: 3 },
              { id: "feedback", label: "Feedback", icon: tabIcon },
            ]}
          />
        ),
      },
    ],
    code: (p) => `<TabBar items={tabs} value="${p.active}" onValueChange={setTab} />`,
    tokens: [{ token: "size.tabBar", cssVar: "--ios-size-tab-bar", defaultValue: "49px", role: "Tab bar height" }],
  },
  {
    id: "TableView",
    name: "TableView",
    category: "Navigation & Data",
    status: "improved",
    description:
      "Grouped list container with section headers/footers, leading icon badges, secondary subtitles, count badges, and accessory indicators.",
    importStatement: 'import { TableView, TableSection, TableCell } from "@sandeep-jaiswar/ui"',
    defaultProps: { variant: "inset", showSubtitle: true, showBadge: true },
    controls: [
      { key: "variant", label: "Variant", type: "select", options: ["inset", "full", "plain"] },
      { key: "showSubtitle", label: "Show Subtitle", type: "boolean" },
      { key: "showBadge", label: "Show Count Badge", type: "boolean" },
    ],
    renderPreview: (p) => (
      <div style={{ width: "100%", maxWidth: 380 }}>
        <TableView variant={p.variant as "inset" | "full" | "plain"}>
          <TableSection header="Connectivity">
            <TableCell
              title="Wi-Fi"
              subtitle={p.showSubtitle ? "Studio_5GHz" : undefined}
              icon="W"
              iconBackground="var(--ios-color-tint)"
              detail="On"
              accessory="disclosure"
              onPress={() => {}}
            />
            <TableCell
              title="Notifications"
              icon="N"
              iconBackground="var(--ios-color-success)"
              badge={p.showBadge ? 3 : undefined}
              accessory="disclosure"
              onPress={() => {}}
            />
          </TableSection>
        </TableView>
      </div>
    ),
    renderOverview: () => (
      <TableView variant="plain">
        <TableSection>
          <TableCell
            title="Wi-Fi"
            subtitle="Studio_5GHz"
            icon="W"
            iconBackground="var(--ios-color-tint)"
            detail="On"
            accessory="disclosure"
            onPress={() => {}}
          />
        </TableSection>
      </TableView>
    ),
    variants: [
      {
        label: "Icon Badge + Subtitle",
        render: () => (
          <TableView variant="plain">
            <TableSection>
              <TableCell
                title="Wi-Fi"
                subtitle="Studio_5GHz"
                icon="W"
                iconBackground="var(--ios-color-tint)"
                detail="On"
                accessory="disclosure"
              />
            </TableSection>
          </TableView>
        ),
      },
      {
        label: "Checkmark + Count Badge",
        render: () => (
          <TableView variant="plain">
            <TableSection>
              <TableCell title="Inbox" badge={12} accessory="checkmark" />
            </TableSection>
          </TableView>
        ),
      },
    ],
    code: (p) =>
      `<TableView variant="${p.variant}">\n  <TableSection header="Connectivity">\n    <TableCell\n      title="Wi-Fi"${p.showSubtitle ? '\n      subtitle="Studio_5GHz"' : ""}\n      icon="W"\n      iconBackground="var(--ios-color-tint)"\n      detail="On"\n      accessory="disclosure"\n    />\n  </TableSection>\n</TableView>`,
    tokens: [
      {
        token: "size.cellMinHeight",
        cssVar: "--ios-size-cell-min-height",
        defaultValue: "44px",
        role: "Minimum row height",
      },
      { token: "size.iconBadge", cssVar: "--ios-size-icon-badge", defaultValue: "28px", role: "Leading icon badge" },
    ],
  },
  {
    id: "Avatar",
    name: "Avatar",
    category: "Navigation & Data",
    status: "new",
    description: "Circular or rounded user avatar with image support, auto-derived initials, and optional status dot.",
    importStatement: 'import { Avatar } from "@sandeep-jaiswar/ui"',
    defaultProps: { name: "Sandeep Jaiswar", size: "md", shape: "circle", status: "online" },
    controls: [
      { key: "name", label: "Name", type: "text" },
      { key: "size", label: "Size", type: "select", options: ["sm", "md", "lg", "xl"] },
      { key: "shape", label: "Shape", type: "select", options: ["circle", "rounded"] },
      { key: "status", label: "Status", type: "select", options: ["online", "away", "busy", "offline"] },
    ],
    renderPreview: (p) => (
      <Avatar
        name={String(p.name)}
        size={p.size as "sm" | "md" | "lg" | "xl"}
        shape={p.shape as "circle" | "rounded"}
        status={p.status as "online" | "away" | "busy" | "offline"}
      />
    ),
    renderOverview: () => (
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <Avatar initials="SJ" status="online" size="sm" />
        <Avatar name="Alex Mercer" status="away" size="md" />
      </div>
    ),
    variants: [
      { label: "Online Status", render: () => <Avatar initials="SJ" status="online" /> },
      { label: "Rounded Large", render: () => <Avatar name="Design System" shape="rounded" size="lg" status="busy" /> },
    ],
    code: (p) => `<Avatar name="${p.name}" size="${p.size}" shape="${p.shape}" status="${p.status}" />`,
    tokens: [{ token: "color.tint", cssVar: "--ios-color-tint", defaultValue: "#0058BC", role: "Default avatar fill" }],
  },
  {
    id: "Badge",
    name: "Badge",
    category: "Navigation & Data",
    status: "new",
    description: "Semantic status and count pill badge in solid, subtle, outline, and dot variants.",
    importStatement: 'import { Badge } from "@sandeep-jaiswar/ui"',
    defaultProps: { label: "9+", tone: "destructive", variant: "solid", size: "md", dot: false },
    controls: [
      { key: "label", label: "Text", type: "text" },
      { key: "tone", label: "Tone", type: "select", options: ["tint", "destructive", "success", "warning", "neutral"] },
      { key: "variant", label: "Variant", type: "select", options: ["solid", "subtle", "outline"] },
      { key: "size", label: "Size", type: "select", options: ["sm", "md"] },
      { key: "dot", label: "Dot Only", type: "boolean" },
    ],
    renderPreview: (p) => (
      <Badge
        tone={p.tone as "tint" | "destructive" | "success" | "warning" | "neutral"}
        variant={p.variant as "solid" | "subtle" | "outline"}
        size={p.size as "sm" | "md"}
        dot={Boolean(p.dot)}
      >
        {String(p.label)}
      </Badge>
    ),
    renderOverview: () => (
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        <Badge tone="tint">New</Badge>
        <Badge tone="destructive">9+</Badge>
        <Badge tone="success" variant="subtle">
          Active
        </Badge>
      </div>
    ),
    variants: [
      {
        label: "Semantic Tones",
        render: () => (
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <Badge tone="tint">New</Badge>
            <Badge tone="destructive">9+</Badge>
            <Badge tone="success">Live</Badge>
            <Badge tone="warning">Beta</Badge>
          </div>
        ),
      },
      {
        label: "Subtle & Outline",
        render: () => (
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <Badge tone="tint" variant="subtle">
              Subtle
            </Badge>
            <Badge tone="destructive" variant="outline">
              Outline
            </Badge>
          </div>
        ),
      },
    ],
    code: (p) =>
      `<Badge tone="${p.tone}" variant="${p.variant}" size="${p.size}"${p.dot ? " dot" : ""}>${p.label}</Badge>`,
    tokens: [
      {
        token: "color.destructive",
        cssVar: "--ios-color-destructive",
        defaultValue: "#BA1A1A",
        role: "Alert count pill",
      },
    ],
  },
  {
    id: "Accordion",
    name: "Accordion",
    category: "Navigation & Data",
    status: "new",
    description: "Expandable disclosure section for progressive settings and FAQs.",
    importStatement: 'import { Accordion } from "@sandeep-jaiswar/ui"',
    defaultProps: { title: "Token Overrides", subtitle: "Customize CSS variables", open: true },
    controls: [
      { key: "title", label: "Title", type: "text" },
      { key: "subtitle", label: "Subtitle", type: "text" },
      { key: "open", label: "Expanded", type: "boolean" },
    ],
    renderPreview: (p, updateProp) => (
      <div style={{ width: "100%", maxWidth: 360 }}>
        <Accordion
          title={String(p.title)}
          subtitle={String(p.subtitle) || undefined}
          open={Boolean(p.open)}
          onOpenChange={(v) => updateProp("open", v)}
        >
          Override any <code>--ios-*</code> CSS custom property on a parent container or pass overrides to{" "}
          <code>ThemeProvider</code>.
        </Accordion>
      </div>
    ),
    renderOverview: () => (
      <Accordion title="Token Overrides" defaultOpen={false}>
        Progressive disclosure content.
      </Accordion>
    ),
    variants: [
      {
        label: "Expanded",
        render: () => (
          <Accordion title="Token Overrides" defaultOpen>
            Override any --ios-* variable on a subtree.
          </Accordion>
        ),
      },
      {
        label: "Collapsed",
        render: () => <Accordion title="Accessibility">Built with native buttons and ARIA regions.</Accordion>,
      },
    ],
    code: (p) => `<Accordion title="${p.title}" open={${p.open}} onOpenChange={setOpen}>\n  ...\n</Accordion>`,
    tokens: [
      { token: "color.separator", cssVar: "--ios-color-separator", defaultValue: "#C1C6D7", role: "Section border" },
    ],
  },
]
