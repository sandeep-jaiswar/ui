import { useState } from "react"
import { ThemeProvider } from "@sandeep-jaiswar/ui"
import { CATALOG_ENTRIES } from "../catalog/registry"
import type { ComponentStatus, PlaygroundThemeConfig } from "../catalog/types"

interface OverviewGridProps {
  themeConfig: PlaygroundThemeConfig
  onSelectEntry: (id: string) => void
}

type OverviewFilter = "all" | "core" | "built" | "improved" | "new"

const TAG_META: Record<ComponentStatus, { label: string; className: string }> = {
  core: { label: "Foundation", className: "cat-tag cat-tag--core" },
  built: { label: "Built", className: "cat-tag cat-tag--built" },
  improved: { label: "Built + Improved", className: "cat-tag cat-tag--improved" },
  new: { label: "New", className: "cat-tag cat-tag--new" },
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
      <div className="cat-overview__header">
        <div>
          <h2 className="cat-overview__title">@sandeep-jaiswar/ui — Complete Library Overview</h2>
          <p className="cat-overview__sub">
            Design tokens, ThemeProvider, {counts.built} core &amp; improved components, and {counts.new} new
            components. Click any card to inspect props and tokens.
          </p>
        </div>

        <div className="cat-seg-toggle" role="group" aria-label="Filter components by status">
          {(
            [
              ["all", `All (${counts.all})`],
              ["core", `Foundations (${counts.core})`],
              ["built", `Built (${counts.built})`],
              ["improved", `Improved (${counts.improved})`],
              ["new", `New (${counts.new})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={filter === key ? "is-active" : ""}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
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
        className="cat-overview__grid"
      >
        {filtered.map((entry) => {
          const meta = TAG_META[entry.status]
          return (
            <article key={entry.id} className="cat-overview-card">
              <div className="cat-overview-card__head">
                <h3 className="cat-overview-card__title">{entry.name}</h3>
                <div className="cat-overview-card__head-right">
                  <span className={meta.className}>{meta.label}</span>
                  <button type="button" className="cat-inspect-link" onClick={() => onSelectEntry(entry.id)}>
                    Inspect →
                  </button>
                </div>
              </div>
              <p className="cat-overview-card__desc">{entry.description}</p>
              <div className="cat-overview-card__body">{entry.renderOverview()}</div>
            </article>
          )
        })}
      </ThemeProvider>
    </div>
  )
}
