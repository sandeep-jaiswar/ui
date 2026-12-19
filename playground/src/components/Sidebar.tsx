import { CATALOG_CATEGORIES, CATALOG_ENTRIES } from "../catalog/registry"
import type { ComponentStatus } from "../catalog/types"
import { Button, SearchBar } from "@sandeep-jaiswar/ui"

interface SidebarProps {
  activeId: string
  search: string
  onSearchChange: (q: string) => void
  onSelect: (id: string) => void
}

const STATUS_BADGE: Record<ComponentStatus, { text: string; className: string } | null> = {
  core: { text: "Core", className: "cat-pill cat-pill-core" },
  improved: { text: "Improved", className: "cat-pill cat-pill-imp" },
  new: { text: "New", className: "cat-pill cat-pill-new" },
  built: null,
}

export function Sidebar({ activeId, search, onSearchChange, onSelect }: SidebarProps) {
  const query = search.trim().toLowerCase()

  return (
    <aside className="cat-sidebar">
      <div className="cat-sidebar-head">
        <div className="cat-brand-row">
          <h1 className="cat-brand-name">@sandeep-jaiswar/ui</h1>
          <span className="cat-brand-badge">Components</span>
        </div>
        <SearchBar
          aria-label="Filter tokens or components"
          placeholder="Filter tokens or components..."
          value={search}
          onValueChange={onSearchChange}
          className="cat-sidebar-search"
          cancelable={false}
        />
      </div>

      <nav className="cat-sidebar-nav" aria-label="Components">
        {CATALOG_CATEGORIES.map((category) => {
          const items = CATALOG_ENTRIES.filter(
            (entry) =>
              entry.category === category &&
              (!query ||
                entry.name.toLowerCase().includes(query) ||
                entry.description.toLowerCase().includes(query) ||
                entry.category.toLowerCase().includes(query)),
          )
          if (items.length === 0) return null

          return (
            <div key={category} className="cat-nav-group">
              <div className="cat-nav-group-label">{category}</div>
              {items.map((item) => {
                const badge = STATUS_BADGE[item.status]
                const isActive = item.id === activeId
                return (
                  <Button
                    key={item.id}
                    className={`cat-nav-item ${isActive ? "is-active" : ""}`}
                    variant="plain"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => onSelect(item.id)}
                  >
                    <span>{item.name}</span>
                    {badge ? <span className={badge.className}>{badge.text}</span> : null}
                  </Button>
                )
              })}
            </div>
          )
        })}
      </nav>
    </aside>
  )
}
