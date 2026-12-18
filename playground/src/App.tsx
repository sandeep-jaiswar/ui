import { useState } from "react"
import { CATALOG_BY_ID, CATALOG_ENTRIES } from "./catalog/registry"
import type { PlaygroundThemeConfig, PropValues } from "./catalog/types"
import { CatalogueStage } from "./components/CatalogueStage"
import { DevicePreview } from "./components/DevicePreview"
import { OverviewGrid } from "./components/OverviewGrid"
import { Sidebar } from "./components/Sidebar"
import { Topbar, type PlaygroundView } from "./components/Topbar"

export function App() {
  const [view, setView] = useState<PlaygroundView>("catalogue")
  const [activeId, setActiveId] = useState<string>("Button")
  const [search, setSearch] = useState("")
  const [themeConfig, setThemeConfig] = useState<PlaygroundThemeConfig>({
    colorScheme: "light",
    preset: "light",
    tint: "#0058BC",
    radiusMd: "6px",
  })

  const [propsByComponent, setPropsByComponent] = useState<Record<string, PropValues>>(() =>
    Object.fromEntries(CATALOG_ENTRIES.map((e) => [e.id, { ...e.defaultProps }])),
  )

  const activeEntry = CATALOG_BY_ID[activeId] ?? CATALOG_ENTRIES[0]
  const activeProps = propsByComponent[activeEntry.id] ?? activeEntry.defaultProps

  const handlePropChange = (key: string, value: string | number | boolean) => {
    setPropsByComponent((prev) => ({
      ...prev,
      [activeEntry.id]: {
        ...(prev[activeEntry.id] ?? activeEntry.defaultProps),
        [key]: value,
      },
    }))
  }

  const handleResetProps = () => {
    setPropsByComponent((prev) => ({
      ...prev,
      [activeEntry.id]: { ...activeEntry.defaultProps },
    }))
  }

  const handleThemeChange = (patch: Partial<PlaygroundThemeConfig>) => {
    setThemeConfig((prev) => ({ ...prev, ...patch }))
  }

  const handleSelectEntry = (id: string) => {
    setActiveId(id)
    setView("catalogue")
  }

  const crumbTitle = view === "overview" ? "All Components" : view === "preview" ? "Device Preview" : activeEntry.name

  return (
    <div className="cat-app">
      {view === "catalogue" ? (
        <Sidebar activeId={activeEntry.id} search={search} onSearchChange={setSearch} onSelect={handleSelectEntry} />
      ) : null}

      <main className="cat-workspace">
        <Topbar
          view={view}
          onViewChange={setView}
          crumbCategory={view === "catalogue" ? activeEntry.category : undefined}
          crumbTitle={crumbTitle}
          themeConfig={themeConfig}
          onThemeChange={handleThemeChange}
        />

        {view === "catalogue" ? (
          <CatalogueStage
            entry={activeEntry}
            propsState={activeProps}
            onPropChange={handlePropChange}
            onResetProps={handleResetProps}
            themeConfig={themeConfig}
          />
        ) : view === "overview" ? (
          <OverviewGrid themeConfig={themeConfig} onSelectEntry={handleSelectEntry} />
        ) : (
          <div className="cat-content">
            <DevicePreview themeConfig={themeConfig} />
          </div>
        )}
      </main>
    </div>
  )
}
