import { useState } from "react"
import {
  Accordion,
  ActionSheet,
  ActivityIndicator,
  Alert,
  Avatar,
  Badge,
  Button,
  NavigationBar,
  NotificationBanner,
  PageControl,
  ProgressView,
  SearchBar,
  SegmentedControl,
  Slider,
  Stepper,
  Switch,
  TabBar,
  TableCell,
  TableSection,
  TableView,
  TextField,
  ThemeProvider,
} from "@sandeep-jaiswar/ui"
import type { PlaygroundThemeConfig } from "../catalog/types"

const tabIcon = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="12" cy="12" r="8" />
  </svg>
)

const tabs = [
  { id: "controls", label: "Controls", icon: tabIcon },
  { id: "lists", label: "Lists", icon: tabIcon, badge: 3 },
  { id: "feedback", label: "Feedback", icon: tabIcon },
]

export function DevicePreview({ themeConfig }: { themeConfig: PlaygroundThemeConfig }) {
  const [tab, setTab] = useState("controls")
  const [alertOpen, setAlertOpen] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [bannerOpen, setBannerOpen] = useState(false)
  const [wifi, setWifi] = useState(true)
  const [volume, setVolume] = useState(45)
  const [qty, setQty] = useState(2)
  const [page, setPage] = useState(0)
  const [query, setQuery] = useState("")
  const [seg, setSeg] = useState("week")
  const [email, setEmail] = useState("sandeep@example.com")

  const themeOverride = {
    color: {
      tint: themeConfig.tint,
      navBarText: themeConfig.tint,
      focusRing: themeConfig.tint,
    },
    radius: { md: themeConfig.radiusMd },
  }

  const preset = themeConfig.colorScheme === "dark" ? "dark" : themeConfig.preset

  return (
    <div className="pg-stage">
      <ThemeProvider colorScheme={themeConfig.colorScheme} preset={preset} theme={themeOverride} className="pg-phone">
        <NavigationBar
          title={tabs.find((t) => t.id === tab)?.label ?? "Controls"}
          headingLevel={2}
          rightAction={<Avatar initials="SJ" size="sm" status="online" />}
        />
        <div className="pg-screen">
          {tab === "controls" && (
            <div className="pg-pad">
              <div className="pg-row">
                <Button variant="filled">Filled</Button>
                <Button>Bordered</Button>
                <Button variant="plain">Plain</Button>
                <Button variant="destructive" shape="pill">
                  Delete
                </Button>
              </div>
              <SegmentedControl
                aria-label="Range"
                value={seg}
                onValueChange={setSeg}
                options={[
                  { value: "day", label: "Day" },
                  { value: "week", label: "Week" },
                  { value: "month", label: "Month" },
                ]}
              />
              <TextField label="Email" value={email} onValueChange={setEmail} placeholder="you@company.com" />
              <Slider aria-label="Volume" value={volume} onValueChange={setVolume} min={0} max={100} />
              <div className="pg-row">
                <Stepper aria-label="Quantity" value={qty} onValueChange={setQty} min={0} max={10} />
                <Badge tone="tint" variant="subtle">
                  Qty: {qty}
                </Badge>
              </div>
              <div className="pg-row">
                <Switch aria-label="Wi-Fi" checked={wifi} onCheckedChange={setWifi} />
                <span>Wi-Fi {wifi ? "on" : "off"}</span>
              </div>
              <SearchBar placeholder="Search" value={query} onValueChange={setQuery} />
            </div>
          )}
          {tab === "lists" && (
            <TableView>
              <TableSection header="Settings">
                <TableCell
                  title="Wi-Fi"
                  subtitle={wifi ? "Studio_5GHz" : "Disconnected"}
                  icon="W"
                  iconBackground="var(--ios-color-tint)"
                  accessory="disclosure"
                  detail={wifi ? "On" : "Off"}
                  onPress={() => {}}
                />
                <TableCell
                  title="Notifications"
                  icon="N"
                  iconBackground="var(--ios-color-success)"
                  badge={3}
                  accessory="disclosure"
                  onPress={() => {}}
                />
                <TableCell title="Cellular" accessory="checkmark" />
              </TableSection>
            </TableView>
          )}
          {tab === "feedback" && (
            <div className="pg-pad">
              <ProgressView aria-label="Download" value={volume / 100} />
              <ActivityIndicator color="tint" />
              <PageControl aria-label="Pages" numberOfPages={5} currentPage={page} onPageChange={setPage} />
              <Button variant="filled" onClick={() => setAlertOpen(true)}>
                Show Alert
              </Button>
              <Button variant="bordered" onClick={() => setSheetOpen(true)}>
                Show ActionSheet
              </Button>
              <Button variant="plain" onClick={() => setBannerOpen(true)}>
                Show Banner
              </Button>
              <NotificationBanner
                open={bannerOpen}
                title="Theme Updated"
                message="Tokens synced live."
                tone="success"
                onDismiss={() => setBannerOpen(false)}
              />
            </div>
          )}
        </div>
        <TabBar aria-label="Sections" items={tabs} value={tab} onValueChange={setTab} />
        <Alert
          open={alertOpen}
          title="Delete Photo?"
          message="This can't be undone."
          onDismiss={() => setAlertOpen(false)}
          actions={[
            { label: "Cancel", style: "cancel" },
            { label: "Delete", style: "destructive" },
          ]}
        />
        <ActionSheet
          open={sheetOpen}
          title="Share Component"
          onDismiss={() => setSheetOpen(false)}
          actions={[{ label: "Copy JSX" }, { label: "Reset", style: "destructive" }]}
        />
      </ThemeProvider>

      <div className="pg-web">
        <div className="pg-web-chrome">
          <span className="pg-dot" style={{ background: "#ff5f57" }} />
          <span className="pg-dot" style={{ background: "#febc2e" }} />
          <span className="pg-dot" style={{ background: "#28c840" }} />
          <span className="pg-url">sandeep-jaiswar.github.io/ui</span>
        </div>
        <ThemeProvider
          colorScheme={themeConfig.colorScheme}
          preset={preset}
          theme={themeOverride}
          className="pg-web-body"
        >
          <NavigationBar
            title="Dashboard"
            headingLevel={2}
            rightAction={
              <Button variant="plain" onClick={() => setAlertOpen(true)}>
                Sign out
              </Button>
            }
          />
          <div className="pg-web-main">
            <nav className="pg-web-side" aria-label="Sidebar">
              <TableView variant="inset">
                <TableSection header="Workspace">
                  <TableCell title="Overview" accessory="checkmark" />
                  <TableCell title="Reports" badge={4} accessory="disclosure" onPress={() => {}} />
                  <TableCell title="Settings" accessory="disclosure" onPress={() => {}} />
                </TableSection>
              </TableView>
            </nav>
            <section className="pg-web-content">
              <SearchBar placeholder="Search workspace" value={query} onValueChange={setQuery} />
              <SegmentedControl
                aria-label="Desktop Range"
                value={seg}
                onValueChange={setSeg}
                options={[
                  { value: "day", label: "Day" },
                  { value: "week", label: "Week" },
                  { value: "month", label: "Month" },
                ]}
              />
              <TextField label="Workspace" value={email} onValueChange={setEmail} />
              <Accordion title="Token Overrides" subtitle="Live CSS Variables">
                Theme changes propagate instantly to nested providers and portals.
              </Accordion>
              <ProgressView aria-label="Usage" value={volume / 100} />
              <Slider aria-label="Desktop Volume" value={volume} onValueChange={setVolume} min={0} max={100} />
              <div className="pg-row">
                <Button variant="filled">Save</Button>
                <Button>Cancel</Button>
                <Button variant="destructive">Delete</Button>
                <Stepper aria-label="Desktop Quantity" value={qty} onValueChange={setQty} min={0} max={10} />
                <Switch aria-label="Desktop Wi-Fi" checked={wifi} onCheckedChange={setWifi} />
              </div>
            </section>
          </div>
        </ThemeProvider>
      </div>
    </div>
  )
}
