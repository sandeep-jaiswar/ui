import { useState } from "react"
import { Button, SegmentedControl, ThemeProvider } from "@sandeep-jaiswar/ui"
import { CATALOG_ENTRIES } from "../catalog/registry"
import type { ComponentStatus, PlaygroundThemeConfig } from "../catalog/types"

interface OverviewGridProps {
  themeConfig: PlaygroundThemeConfig
  onSelectEntry: (id: string) => void
}

type OverviewFilter = "all" | "core" | "built" | "improved" | "new"

const TAG_META: Record<ComponentStatus, { label: string; className: string }> = {
  core: { label: "Foundation", className: "cat-tag cat-tag-core" },
  built: { label: "Built", className: "cat-tag cat-tag-built" },
  improved: { label: "Built + Improved", className: "cat-tag cat-tag-improved" },
  new: { label: "New", className: "cat-tag cat-tag-new" },
}

export function OverviewGrid({ themeConfig, onSelectEntry }: OverviewGridProps) {
  const [filter, setFilter] = useState<OverviewFilter>("all")

  const filtered = CATALOG_ENTRIES.filter((entry) => {
    if (filter === "all") return true
    if (filter === "built") return entry.status === "built" || entry.status === "improved"
    return entry.status === filter
  })

  const counts = {
    all: CATALOG_ENTRIES.length,
    core: CATALOG_ENTRIES.filter((e) => e.status === "core").length,
    built: CATALOG_ENTRIES.filter((e) => e.status === "built" || e.status === "improved").length,
    improved: CATALOG_ENTRIES.filter((e) => e.status === "improved").length,
    new: CATALOG_ENTRIES.filter((e) => e.status === "new").length,
  }

  return (
    <div className="cat-overview">
      <div className="cat-overview-header">
        <div>
          <h2 className="cat-overview-title">@sandeep-jaiswar/ui — Complete Library</h2>
          <p className="cat-overview-sub">
            Design tokens, ThemeProvider, {counts.built} core &amp; improved components, and {counts.new} new
            components. Click any card to inspect props and tokens.
          </p>
        </div>

        <SegmentedControl
          aria-label="Filter components by status"
          className="cat-seg-control"
          value={filter}
          onValueChange={(value) => setFilter(value as OverviewFilter)}
          options={[
            { value: "all", label: `All (${counts.all})` },
            { value: "core", label: `Foundations (${counts.core})` },
            { value: "built", label: `Built (${counts.built})` },
            { value: "improved", label: `Improved (${counts.improved})` },
            { value: "new", label: `New (${counts.new})` },
          ]}
        />
      </div>

      <ThemeProvider
        colorScheme={themeConfig.colorScheme}
        preset={themeConfig.colorScheme === "dark" ? "dark" : themeConfig.preset}
        theme={{
          color: {
            tint: themeConfig.tint,
            navBarText: themeConfig.tint,
            focusRing: themeConfig.tint,
          },
          radius: {
            md: themeConfig.radiusMd,
          },
        }}
        className="cat-overview-grid"
      >
        {filtered.map((entry) => {
          const meta = TAG_META[entry.status]
          return (
            <article key={entry.id} className="cat-overview-card">
              <div className="cat-overview-card-head">
                <h3 className="cat-overview-card-title">{entry.name}</h3>
                <div className="cat-overview-card-head-right">
                  <span className={meta.className}>{meta.label}</span>
                  <Button
                    variant="plain"
                    size="sm"
                    className="cat-inspect-link"
                    onClick={() => onSelectEntry(entry.id)}
                  >
                    Inspect →
                  </Button>
                </div>
              </div>
              <p className="cat-overview-card-desc">{entry.description}</p>
              <div className="cat-overview-card-body">{entry.renderOverview()}</div>
            </article>
          )
        })}
      </ThemeProvider>
    </div>
  )
}
