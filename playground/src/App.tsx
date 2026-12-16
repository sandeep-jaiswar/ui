import { useState } from "react"
import {
  ActivityIndicator,
  Alert,
  Button,
  NavigationBar,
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
  ThemeProvider,
} from "@sandeep-jaiswar/ui"

const tabIcon = (
  <svg width="25" height="25" viewBox="0 0 25 25" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="12.5" cy="12.5" r="8" />
  </svg>
)

const tabs = [
  { id: "controls", label: "Controls", icon: tabIcon },
  { id: "lists", label: "Lists", icon: tabIcon, badge: 3 },
  { id: "feedback", label: "Feedback", icon: tabIcon },
]

export function App() {
  const [tint, setTint] = useState("#007aff")
  const [tab, setTab] = useState("controls")
  const [alertOpen, setAlertOpen] = useState(false)
  const [wifi, setWifi] = useState(true)
  const [volume, setVolume] = useState(40)
  const [qty, setQty] = useState(1)
  const [page, setPage] = useState(0)
  const [query, setQuery] = useState("")
  const [seg, setSeg] = useState("day")

  return (
    <div className="pg">
      <aside className="pg-panel">
        <h1>iOS 8 UI</h1>
        <p>Live playground for @sandeep-jaiswar/ui. Theme it with CSS variables.</p>
        <label htmlFor="tint">Tint color</label>
        <input id="tint" type="color" value={tint} onChange={(e) => setTint(e.target.value)} />
        <label>
          <a href="https://github.com/sandeep-jaiswar/ui">GitHub</a>
        </label>
      </aside>

      <div className="pg-stage">
        <ThemeProvider
          theme={{ color: { tint, navBarText: tint, focusRing: tint, tintPressed: tint } }}
          className="pg-phone"
        >
          <NavigationBar title={tabs.find((t) => t.id === tab)!.label} />
          <div className="pg-screen">
            {tab === "controls" && (
              <div className="pg-pad">
                <div className="pg-row">
                  <Button variant="filled">Filled</Button>
                  <Button>Bordered</Button>
                  <Button variant="plain">Plain</Button>
                  <Button variant="destructive">Delete</Button>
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
                <Slider aria-label="Volume" value={volume} onValueChange={setVolume} min={0} max={100} />
                <div className="pg-row">
                  <Stepper aria-label="Quantity" value={qty} onValueChange={setQty} min={0} max={10} />
                  <span>Qty: {qty}</span>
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
                  <TableCell title="Wi-Fi" accessory="disclosure" detail={wifi ? "Home" : "Off"} onPress={() => {}} />
                  <TableCell title="Bluetooth" detail="On" accessory="disclosure" onPress={() => {}} />
                  <TableCell title="Cellular" accessory="checkmark" />
                </TableSection>
              </TableView>
            )}
            {tab === "feedback" && (
              <div className="pg-pad">
                <ProgressView aria-label="Download" value={volume / 100} />
                <ActivityIndicator />
                <PageControl aria-label="Pages" numberOfPages={5} currentPage={page} onPageChange={setPage} />
                <Button variant="filled" onClick={() => setAlertOpen(true)}>
                  Show Alert
                </Button>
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
        </ThemeProvider>
        <div className="pg-web">
          <div className="pg-web-chrome">
            <span className="pg-dot" style={{ background: "#ff5f57" }} />
            <span className="pg-dot" style={{ background: "#febc2e" }} />
            <span className="pg-dot" style={{ background: "#28c840" }} />
            <span className="pg-url">sandeep-jaiswar.github.io/ui</span>
          </div>
          <ThemeProvider
            theme={{ color: { tint, navBarText: tint, focusRing: tint, tintPressed: tint } }}
            className="pg-web-body"
          >
            <NavigationBar
              title="Dashboard"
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
                    <TableCell title="Reports" accessory="disclosure" onPress={() => {}} />
                    <TableCell title="Settings" accessory="disclosure" onPress={() => {}} />
                  </TableSection>
                </TableView>
              </nav>
              <section className="pg-web-content">
                <SearchBar placeholder="Search" value={query} onValueChange={setQuery} />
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
                <ProgressView aria-label="Usage" value={volume / 100} />
                <Slider aria-label="Volume" value={volume} onValueChange={setVolume} min={0} max={100} />
                <div className="pg-row">
                  <Button variant="filled">Save</Button>
                  <Button>Cancel</Button>
                  <Button variant="destructive">Delete</Button>
                  <Stepper aria-label="Quantity" value={qty} onValueChange={setQty} min={0} max={10} />
                  <Switch aria-label="Wi-Fi" checked={wifi} onCheckedChange={setWifi} />
                </div>
              </section>
            </div>
          </ThemeProvider>
        </div>
      </div>
    </div>
  )
}
